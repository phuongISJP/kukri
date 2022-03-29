import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { SocialMediaAccount } from 'src/app/shared';

@Component({
  templateUrl: './social-media-account-info.component.html',
})
export class SocialMediaAccountInfoComponent implements OnInit {
  readonly accounts: SocialMediaAccount[] = [
    new SocialMediaAccount(1, "John Doe", "https://facebook.com/johndoe", "0 ~ 999", ["E-commerce"]),
    new SocialMediaAccount(2, "Insta Gram", "https://instagram.com/adamlevis", "0 ~ 999", ["E-commerce"]),
    new SocialMediaAccount(3, "Fantasy Fruit", "https://facebook.com/fantasyfruit", "0 ~ 999", ["E-commerce"]),
    new SocialMediaAccount(4, "John Doe", "https://twitter.com/johndoe", "0 ~ 999", ["E-commerce"]),
    new SocialMediaAccount(4, "John Doe", "https://twitter.com/johndoefgfgggggggggggggggggggggggggggggggggggggggg", "0 ~ 999", ["E-commerce"])
  ]

  constructor(private location: Location) { }

  ngOnInit() {
  }
  
  back() {
    this.location.back();
  }
}
