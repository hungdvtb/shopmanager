<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;

class LogRequestTime
{
    public function handle($request, Closure $next)
    {
        $start = microtime(true);
        $queryTime = 0;
        $queries = [];

        // Lắng nghe query SQL
        DB::listen(function ($query) use (&$queryTime, &$queries) {
            $queryTime += $query->time;
            $queries[] = [
                'sql' => $query->sql,
                'time_ms' => $query->time,
            ];
        });

        // Nếu có external API gọi qua Guzzle, ta có thể đo riêng (xem bên dưới)

        $response = $next($request);

        $total = round((microtime(true) - $start) * 1000, 2);

        Log::info('Performance', [
            'path' => $request->path(),
            'method' => $request->method(),
            'total_ms' => $total,
            'db_ms' => round($queryTime, 2),
            'db_queries' => count($queries),
            'status' => $response->status(),
            'memory_kb' => round(memory_get_peak_usage() / 1024, 2),
            'slow' => $total > 500 ? '⚠️ slow' : '',
        ]);

        // Nếu muốn, có thể log query chi tiết khi chậm
        if ($total > 1000) {
            Log::debug('Slow request queries', $queries);
        }

        return $response;
    }
}
