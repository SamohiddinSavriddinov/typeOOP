// Bank account

// type Transaction = {
//   type: "deposit" | "withdraw";
//   date: string;
//   amount: number;
// };

// class BankAccount {
//   #balance: number = 0;
//   owner: string;
//   transactions: Transaction[];

//   constructor(owner: string) {
//     this.owner = owner;
//     this.transactions = [];
//   }

//   deposit(amount: number): string {
//     if (amount <= 0 || typeof amount !== "number") {
//       throw new Error("0 yoki undan kam summa qo'sha olmaysiz");
//     }

//     this.#balance += amount;

//     this.transactions.push({
//       type: "deposit",
//       date: `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`,
//       amount: amount,
//     });

//     return `Balansga ${amount} so'm qo'shildi`;
//   }

//   getBalance(): string {
//     return `${this.#balance} so'm`;
//   }

//   withdraw(amount: number): string {
//     if (amount <= 0 || typeof amount !== "number") {
//       throw new Error("Yechib olish imkoni yo'q");
//     }

//     if (amount > this.#balance) {
//       throw new Error(
//         "Yechib olish imkoni yoq balansingizda yetarli mablag mavjud emas."
//       );
//     }

//     this.#balance -= amount;

//     this.transactions.push({
//       type: "withdraw",
//       date: `${new Date().getHours()}:${new Date().getMinutes()}:${new Date().getSeconds()}`,
//       amount: amount,
//     });

//     return `Balansingizdan ${amount} so'm miqdoridagi mablag' yechib olindi.`;
//   }

//   get getTransactions(): Transaction[] {
//     return this.transactions;
//   }
// }

// const ali = new BankAccount("Ali");

// console.log(ali.deposit(80));
// console.log(ali.withdraw(50));

// console.log("Egasi:", ali.owner);
// console.log("Balans:", ali.getBalance());
// console.log("Tarix:", ali.getTransactions);








// Avto ijara

// class Vehicle {
//     brand: string
//     model: string
//     pricePerDay: number

//     constructor(brand: string, model: string, pricePerDay: number) {
//         this.brand = brand
//         this.model = model
//         this.pricePerDay = pricePerDay
//     }

//     rent(days: number): void {
//         const total = this.calculatePrice(days)
//         console.log(`${this.brand} ${this.model} - ${days} kun ijara. Jami narx ${total}$`)
//     }

//     calculatePrice(days: number): number {
//         return this.pricePerDay * days
//     }
// }

// class Car extends Vehicle {}

// class Motorcycle extends Vehicle {
//     calculatePrice(days: number): number {
//         return this.pricePerDay * days * 0.9
//     }
// }

// class Truck extends Vehicle {
//     calculatePrice(days: number): number {
//         return (this.pricePerDay * days) * 1.2
//     }
// }

// const car = new Car("BMW", "M5", 200)
// const moto = new Motorcycle("BMW", "M1000RR", 150)
// const truck = new Truck("Mercedes", "ZETROS", 50)

// car.rent(5)
// moto.rent(7)
// truck.rent(10)








// Online shop

// class Product {
//   id: number;
//   name: string;
//   price: number;
//   stock: number;

//   constructor(id: number, name: string, price: number, stock: number) {
//     this.id = id;
//     this.name = name;
//     this.price = price;
//     this.stock = stock;
//   }
// }

// type CartItem = {
//   product: Product;
//   quantity: number;
// };

// class Cart {
//   items: CartItem[];

//   constructor() {
//     this.items = [];
//   }

//   addProduct(product: Product, quantity: number): void {
//     if (quantity > product.stock) {
//       throw new Error(`Bizda ${product.name} faqat ${product.stock} dona mavjud`);
//     }

//     this.items.push({ product, quantity });
//     console.log(`${product.name} savatga muvaffaqiyatli qo'shildi.`);
//   }

//   removeProduct(productID: number): void {
//     this.items = this.items.filter((item) => item.product.id !== productID);
//     console.log("Mahsulot o'chirildi.");
//   }

//   updateQty(productID: number, quantity: number): void {
//     for (let item of this.items) {
//       if (item.product.id === productID) {
//         if (quantity > item.product.stock) {
//           throw new Error(`Xatolik: Bizda ${item.product.name} yo'q`);
//         }

//         item.quantity = quantity;
//         console.log("Miqdor o'zgartirildi");
//       }
//     }
//   }

//   totalPrice(): number {
//     let total = 0;

//     for (let item of this.items) {
//       total += item.product.price * item.quantity;
//     }

//     return total;
//   }
// }

// class User {
//   name: string;
//   cart: Cart;

//   constructor(name: string) {
//     this.name = name;
//     this.cart = new Cart();
//   }

//   addToCart(product: Product, quantity: number): void {
//     this.cart.addProduct(product, quantity);
//   }
// }

// class Order {
//   items: CartItem[];
//   totalPrice: number;
//   status: string;

//   constructor(cart: Cart) {
//     this.items = cart.items;
//     this.totalPrice = cart.totalPrice();
//     this.status = "Kutilmoqda";
//   }

//   updateStatus(newStatus: string): void {
//     if (typeof newStatus !== "string") {
//       throw new Error("Status yangilanmadi, nimadir xato ketdi.");
//     }

//     this.status = newStatus;
//     console.log(`Buyurtma holati: ${this.status}`);
//   }
// }

// const laptop = new Product(1, "MacBook", 1200, 3);
// const user = new User("Muhammad Rizo");



// user.addToCart(laptop, 2);

// console.log("Jami summa: $" + user.cart.totalPrice());

// const order = new Order(user.cart);

// console.log("Buyurtma summasi: $" + order.totalPrice);

// order.updateStatus("To'landi");
