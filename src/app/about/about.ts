import { Component } from '@angular/core';
import { Card } from '../card/card';

@Component({
  selector: 'app-about',
  imports: [Card],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  trackById(index: number, item: any) {
  return item.id;
}
districts=[{
  id:1,
  title:"Kasaragod",
  description:"Known for beautiful beaches and forts.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",},

{
  id:2,
  title:"Kannur",
  description:"Famous for theyyam and handloom.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:3,
  title:"Wayanad",
  description:"Cool hill station with forests and wildlife.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:4,
  title:"Kozhikode",
  description:"Land of tasty food and historic trade.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:5,
  title:"Malappuram",
  description:"Strong football and rich culture.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:6,
  title:"Palakkad",
  description:"Gateway to kerala with lush paddy fields.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:7,
  title:"Thrissur",
  description:"Cultural capital with grand pooram festival.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:8,
  title:"Ernakulam",
  description:"Commercial hub with busy kochi city.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:9,
  title:"Idukki",
  description:"Filled with hills,dams,and spice gardens.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:10,
  title:"Kottayam",
  description:"Famous for education and rubber plantations",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:11,
  title:"Alappuzha",
  description:"Land of backwaters and houseboats.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:12,
  title:"Pathanamthitta",
  description:"Pilgirm center with sabarimala temple.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:13,
  title:"Kollam",
  description:"Known for cashews and ashtamudi temple.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
},
{
  id:14,
  title:"Trivandrum",
  description:"State capital with beaches and temples.",
  ImgLink:"fa93b047-37de-4332-aa89-26316ee9680c.jpeg",
}
]
}

