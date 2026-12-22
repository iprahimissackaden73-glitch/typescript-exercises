

 let productName: string = "watermelon";
console.log(productName);

let price: number = 25;
console.log(price);

 const discount: number = 50;
console.log(discount);





function getdiscountedPrice(price: number, discount: number): number {
    let discountedPrice: number = price - (price * discount / 100);
    return discountedPrice;
}



function printLength(x: string | unknown[]): void {
    if (typeof x === "string" || Array.isArray(x)) {
        console.log(x.length);
    } else {
        console.log("Input is neither a string nor an array.");
    }
}