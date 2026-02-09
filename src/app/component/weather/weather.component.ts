import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpclientService } from '../../@httpclient/httpclient.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.component.html',
  styleUrls:['./weather.component.scss'],
})
export class WeatherComponent implements OnInit {
  DatasetDescription: string = '';
locationsName: string = '';
location: any[] = [];
chooseLocation: string = '';
weather: any[] = [];
weatherTemp: number = 0;


  constructor(private httpclient: HttpclientService) {}

 ngOnInit(): void {

  this.httpclient.getApi(
    'https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=CWA-AF8F7225-1E93-48DF-B46F-CFA70CCC23EA&limit=3'
  ).subscribe((res: any) => {

    console.log('API 回傳資料:', res);


    const loc = res.records.Locations[0];


    this.DatasetDescription = loc.DatasetDescription;
    this.locationsName = loc.LocationsName;
    this.location = loc.Location;

    // 如果有區域資料，預設選第一個
    if (this.location.length > 0) {
      this.changeLocation(this.location[0]);
    }
  });
}

// 切換區域
changeLocation(location: any) {
  if (!location) return;

  // 記錄目前選中的區域名稱
  this.chooseLocation = location.LocationName;

  // WeatherElement 是該區域的天氣陣列
  this.weather = location.WeatherElement || [];

  // 找出氣溫 TEMP 元素
  const temp = this.weather.find(e => e.ElementName === 'TEMP');
  this.weatherTemp = temp ? temp.Value : 0;

  console.log('當前區域天氣資料：', this.weather);
}
}
