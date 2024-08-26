import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { NgImageSliderComponent } from 'ng-image-slider';

import { Banner, BannerGroup, CreativeLinks, ShowCreative } from '../../../../../shared/models';
import { allowedImageExtensions, creativeType } from '../../../../../shared/constants';
import { CreativeService, FileService } from '../../../../../shared/services';

@Component({
  selector: 'app-creative-details',
  templateUrl: './creative-details.component.html',
  styleUrls: [ './creative-details.component.scss' ]
})
export class CreativeDetailsComponent implements OnInit {
  @Input() showCreative: ShowCreative;
  @Output() hideCreativeDetails = new EventEmitter();
  @ViewChild('imageSlider', { static: false }) slider: NgImageSliderComponent;

  isLoading = false;
  isFailed = false;
  isImageCreative = false;
  campaignId: number;
  campaignStatus = '';
  creativeGroup: BannerGroup;
  creative: Banner;
  creativeLinks: CreativeLinks;
  isQuickLink = false;
  selectedCreativeIndex = 0;
  isCreativeDownloading = false;
  images = [];

  get canPreviousImage() {
    return this.selectedCreativeIndex !== 0;
  }

  get canNextImage() {
    return this.selectedCreativeIndex < this.images.length - 1;
  }

  constructor(protected route: ActivatedRoute, private creativeService: CreativeService, private fileService: FileService) {
  }

  ngOnInit() {
    this.buildCreativeDetailsData();
    this.buildImages();
  }

  buildCreativeDetailsData() {
    this.isLoading = true;
    if (this.showCreative) {
      this.campaignId = this.showCreative.campaignId;
      this.campaignStatus = this.showCreative.campaignStatus;
      if (this.showCreative.creativeType === creativeType.image) {
        this.isImageCreative = true;
        this.creativeGroup = this.showCreative.creative;
        this.creative = this.creativeGroup.creatives[this.selectedCreativeIndex];
        this.createCreativeLinks(this.creative);
        this.creativeLinks.title = this.creativeGroup.name;
        this.creativeLinks.imageLink = this.creative.imageLink;
        this.creativeLinks.imageUrl = this.creative.imageUrl;
        this.isLoading = false;
      } else if (this.showCreative.creativeType === creativeType.quickLink) {
        this.isQuickLink = true;
        const quickLink = this.showCreative.creative;
        this.createCreativeLinks(quickLink);
        this.creativeLinks.title = 'Quick Link';
      } else if (this.showCreative.creativeType === creativeType.text) {
        const textCreative = this.showCreative.creative;
        this.createCreativeLinks(textCreative);
        this.creativeLinks.title = textCreative.text;
        this.creativeLinks.textLink = textCreative.textLink;
      }
      this.creativeLinks.creativeType = this.showCreative.creativeType;
      this.isLoading = false;
    } else {
      this.isFailed = true;
      this.isLoading = false;
    }
  }

  buildImages() {
    if (this.showCreative) {
      if (this.showCreative.creativeType === creativeType.image) {
        this.images = this.creativeGroup.creatives.map(creative => {
          return {
            image: creative.imageUrl,
            thumbImage: creative.imageUrl,
            title: `${ creative.width } x ${ creative.height }`
          };
        });
        setTimeout(() => {
          this.updateThumbnailHighlight();
        }, 0);
      }
    }
  }

  createCreativeLinks(creative: Banner) {
    this.creativeLinks = new CreativeLinks();
    this.creativeLinks.affiliateLink = creative.affiliateLink;
    this.creativeLinks.isGoogleAdsUrlsVisible = creative.isGoogleAdsUrlsVisible;
    this.creativeLinks.trackingTemplate = creative.trackingTemplate;
    this.creativeLinks.finalUrl = creative.finalUrl;
    this.creativeLinks.landingUrl = creative.landingUrl;
  }

  hideDetails(selectedTabIndex: number) {
    this.hideCreativeDetails.emit(selectedTabIndex);
  }

  downloadImage(): void {
    this.isCreativeDownloading = true;
    this.creativeService.getImageOfCreative(this.creative.id).subscribe(
      (base64EncodedImage: string) => {
        if (base64EncodedImage != null) {
          const fileName = 'image-' + this.creative.id;
          let fileExtension = this.creative.imageUrl.split('.').pop();
          if (allowedImageExtensions.indexOf(fileExtension.toLowerCase()) < 0) {
            fileExtension = 'jpg';
          }
          this.fileService.downloadImageFileFromBase64Data(base64EncodedImage, fileName, fileExtension);
          this.isCreativeDownloading = false;
        }
      },
      (error: Response) => {
        this.isCreativeDownloading = false;
        this.isFailed = true;
      }
    );
  }

  onPrevImageClick() {
    this.selectedCreativeIndex = this.selectedCreativeIndex === 0
      ? 0
      : this.selectedCreativeIndex - 1;
    this.slider.prev();
    this.updateThumbnailHighlight();
    this.buildCreativeDetailsData();
  }

  onNextImageClick() {
    this.selectedCreativeIndex = this.selectedCreativeIndex === this.images.length - 1
      ? this.images.length - 1
      : this.selectedCreativeIndex + 1;
    this.slider.next();
    this.updateThumbnailHighlight();
    this.buildCreativeDetailsData();
  }

  updateThumbnailHighlight() {
    const items = document.querySelectorAll('.img-div');
    if (items.length > 0) {
      for (const item of items) {
        item.classList.remove('highlight');
      }
      items[this.selectedCreativeIndex].classList.add('highlight');
    }
  }

  onImageClick(index: number) {
    this.selectedCreativeIndex = index;
    this.updateThumbnailHighlight();
    this.buildCreativeDetailsData();
  }
}
