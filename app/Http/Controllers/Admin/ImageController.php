<?php

namespace App\Http\Controllers\Admin;
use App\Models\Image;
use App\Http\Requests\StoreImage;
use Illuminate\Support\Facades\Storage;
use App\Http\Controllers\Controller;
use App\Test;
class ImageController extends Controller
{
    
    public function postUpload(StoreImage $request)
    {
        $path = Storage::disk('s3')->put('images/originals', $request->file, 'public');
        $request->merge([
            'size' => $request->file->getSize(),
            'path' => $path
        ]);
        Test::create($request->only('path', 'title', 'size'));
        return back()->with('success', 'Image Successfully Saved');
    }

    public function destroy(Image $image)
    {
        $path = $image->path;
        $image->delete();
        Storage::disk('s3')->delete($image->path);
        return back()->with('success', 'Image Successfully Saved');
    }
}
