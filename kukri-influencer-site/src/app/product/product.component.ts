import { slideInOutAnimation } from '../shared';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import { decimalFormatByCountryCode, isDecimalCheckByCountryCode } from '../shared/constants/common';

@Component( {
    selector: 'app-product',
    templateUrl: './product.component.html',
    styleUrls: ['./product.component.css'],
    animations: [slideInOutAnimation],
    host: { '[@slideInOutAnimation]': '' }
})
export class ProductComponent implements OnInit {

    productName: string = 'MSDian T-Shirt';
    productPrice: number = 2410000.2;
    countryCode: string = 'TH';
    description: string = 'Áo thun nam trơn form rộng ATNam01</br>được may từ chất liệu vải thun mềm và thoáng mát mang lại sự thoải</br>mái cho người mặc. Áo may từ vải thun cao cấp nên rất mềm mại, co</br>giãn và thấm hút mồ hôi tốt mang lại sự thoáng mát khi mặc, phù hợp</br>với những bạn cần phải vận động thường xuyên. Vải dễ giặt sạch bằng</br>tay hoặc máy, rất nhanh khô, giúp bạn tiết kiệm thời gian giặt giũ.</br>Đường may tinh tế, tỉ mỉ và chắc chắn khẳng định chất lượng của sản</br>phẩm. Kiểu áo mang tính ứng dụng cao, có thể kết hợp cùng các cùng</br>quần jeans dài, quần âu khi đi làm, đi chơi, hoặc phối cùng quần</br>short đơn giản khi dạo phố, du lịch. Áo thun nam trơn form rộng</br>ATNam01 được may từ chất liệu vải thun mềm và thoáng mát mang lại sự</br>thoải mái cho người mặc. Áo may từ vải thun cao cấp nên rất mềm mại,</br>co giãn và thấm hút mồ hôi tốt mang lại sự thoáng mát khi mặc, phù</br>hợp với những bạn cần phải vận động thường xuyên. Vải dễ giặt sạch</br>bằng tay hoặc máy, rất nhanh khô, giúp bạn tiết kiệm thời gian giặt</br>giũ. Đường may tinh tế, tỉ mỉ và chắc chắn khẳng định chất lượng của</br>sản phẩm. Kiểu áo mang tính ứng dụng cao, có thể kết hợp cùng các</br>cùng quần jeans dài, quần âu khi đi làm, đi chơi, hoặc phối cùng</br>quần short đơn giản khi dạo phố, du lịch. Áo thun nam trơn form rộng</br>ATNam01 được may từ chất liệu vải thun mềm và thoáng mát mang lại sự</br>thoải mái cho người mặc. Áo may từ vải thun cao cấp nên rất mềm mại,</br>co giãn và thấm hút mồ hôi tốt mang lại sự thoáng mát khi mặc, phù</br>hợp với những bạn cần phải vận động thường xuyên. Vải dễ giặt sạch</br>bằng tay hoặc máy, rất nhanh khô, giúp bạn tiết kiệm thời gian giặt</br>giũ. Đường may tinh tế, tỉ mỉ và chắc chắn khẳng định chất lượng của</br>sản phẩm. Kiểu áo mang tính ứng dụng cao, có thể kết hợp cùng các</br>cùng quần jeans dài, quần âu khi đi làm, đi chơi, hoặc phối cùng</br>quần short đơn giản khi dạo phố, du lịch';
    decimalFormat: string = '1.0-0';
    imageUrl: string = 'https://www.beyoung.in/media/catalog/product/cache/c687aa7517cf01e65c009f6943c2b1e9/m/s/msdian_army_green_men_mockup_1.jpg';
    landingUrl: string = 'https://google.com';
    public constructor(private route: ActivatedRoute) {
    }

    ngOnInit() {
        const productId = this.route.snapshot.queryParamMap.get("product");
        const isDecimalCheck = isDecimalCheckByCountryCode.find( item => item.name === this.countryCode.toLowerCase() ).value;
        const decimalFormatItem = isDecimalCheck ? this.countryCode.toLowerCase() + '-' + (this.productPrice % 1 != 0) : this.countryCode.toLowerCase();
        this.decimalFormat = decimalFormatByCountryCode.find( item => item.name === decimalFormatItem ).value.toString();
    }

    onNavigate() {
        window.open(this.landingUrl);
    }
}
