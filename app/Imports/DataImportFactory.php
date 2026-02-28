<?php
namespace App\Imports;
 
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\Importable;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\ToCollection;
use App\Model\ImportData;
use Illuminate\Database\Eloquent\ModelNotFoundException;
class DataImportFactory implements ToCollection, WithHeadingRow
{
    use Importable;

    protected $import_model = '';

    protected $rowStart = 1;
      
    protected $type = '';
    
    public function setRowStart($row){
        $this->rowStart = $row;
        return $this;
    }

    public function setType($type){
        $this->type =$type;
        return $this;
    }
    public function headingRow(): int
    {  
        return $this->rowStart;
    }
    public function collection(Collection $rows)
    {     
        

        if($rows->count()){  
            ImportData::create(['data'=> json_encode($rows),'type'=> $this->type]);
        }else{
            throw new ModelNotFoundException('File chưa có dữ liệu');
        }

        

    }
}

