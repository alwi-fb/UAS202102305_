import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-mahasiswa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mahasiswa.html',
  styleUrls: ['./mahasiswa.css']
})
export class Mahasiswa implements OnInit {

  nim = '202102350';
  nama = 'Alwi Fetrix Brian';

  rates: { symbol: string; value: number }[] = [];

  ngOnInit(): void {
    fetch('https://openexchangerates.org/api/latest.json?app_id=3acf3c7c97f54565aeb5448892254d36')
      .then(res => res.json())
      .then(data => {
        this.rates = Object.entries(data.rates).map(
          ([symbol, value]) => ({ symbol, value: value as number })
        );

        setTimeout(() => {
          $('#datatable').DataTable();
        }, 300);
      });
  }
}
