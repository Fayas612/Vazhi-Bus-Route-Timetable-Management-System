<?php
namespace Database\Seeders;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
class DatabaseSeeder extends Seeder {
 public function run(): void {
  $driver=User::firstOrCreate(['email'=>'driver@vazhi.test'], ['name'=>'Nimal Perera','password'=>Hash::make('VazhiDemo!2026')]);
  if ($driver->wasRecentlyCreated) { $driver->role='driver'; $driver->save(); }
  $this->call(AdminDemoSeeder::class);
  $rows=[
   ['1','Colombo','Kandy','SLTB','Government','NC-5428','Semi luxury','06:30','09:45',420,195],
   ['1','Colombo','Kandy','Lanka Express','Private','WP-ND-8291','Air conditioned','07:00','10:00',680,180],
   ['1','Colombo','Kandy','SLTB','Government','NC-7103','Normal service','07:30','11:00',350,210],
   ['1','Colombo','Kandy','Central Travels','Private','CP-NC-3912','Air conditioned','08:15','11:15',720,180],
   ['2','Colombo','Galle','Southern Express','Private','SP-ND-1240','Air conditioned','07:00','09:15',850,135],
   ['87','Colombo','Jaffna','SLTB','Government','NP-NC-2026','Semi luxury','08:00','16:30',1600,510],
   ['1','Kandy','Colombo','SLTB','Government','NC-6331','Normal service','09:00','12:30',350,210],
   ['2','Galle','Colombo','SLTB','Government','SP-NC-1182','Normal service','10:00','13:00',500,180],
  ];
  foreach($rows as $i=>$r) {
   [$route,$from,$to,$operator,$type,$reg,$service,$dep,$arr,$fare,$duration]=$r;
   $names=$to==='Kandy'?['Colombo Fort','Kadawatha','Nittambuwa','Kegalle','Peradeniya','Kandy Bus Stand']:[$from.' Bus Stand',$to==='Galle'?'Panadura':($to==='Jaffna'?'Kurunegala':'Ambepussa'),$to.' Bus Stand'];
   $stops=[];
   foreach($names as $j=>$name) $stops[]=['name'=>$name,'time'=>date('H:i',strtotime($dep)+round($duration*$j/(count($names)-1))*60)];
   DB::table('trips')->updateOrInsert(['registration'=>$reg],['driver_id'=>$driver->id,'route_number'=>$route,'origin'=>$from,'destination'=>$to,'operator'=>$operator,'type'=>$type,'service'=>$service,'departure'=>$dep,'arrival'=>$arr,'fare'=>$fare,'duration'=>$duration,'delay_minutes'=>$i===1?8:0,'status'=>$i<2?'On route':'Scheduled','current_stop'=>$names[$i===0?2:0],'stops'=>json_encode($stops),'created_at'=>now(),'updated_at'=>now()]);
  }
 }
}
