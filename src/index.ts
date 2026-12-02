// type annotations
const nome: string = "Ana";
const idade: number = 30;
const altura: number = 1.75;
const temCNH: boolean = true;

// arrays
const hobbies: string[] = ["ler", "correr", "cozinhar"];

// objetos
const pessoa: { nome: string; idade: number; altura: number; temCNH: boolean } = {
    nome: nome,
    idade: 30,
    altura: 1.75,
    temCNH: true,
};

// funções
function somar(a: number, b: number): number {
    return a + b;
}

console.log(somar(1, 2));

//----------Diferença entre type e interface-----------------------------------
// o type é mais flexível e pode ser usado para criar tipos complexos, enquanto a interface é mais restrita e só pode ser usada para criar tipos complexos que serão usados em objetos
//Interface aceita somente objetos
type Cpf = string;



interface User {
    nome: string;
    idade: number;
    altura: number;
    temCNH: boolean;
    wallet?: UserWallet;
}

interface UserWallet {
    carteira?: string;
    saldo?: number;
}

interface Admin extends User {
    banir(user: User): void;
    kick(user: User): void;
}


function validarDocumento(documento: User) {
    console.log(documento.wallet?.carteira);
}

validarDocumento({
    nome: "Ana",
    idade: 30,
    altura: 1.75,
    temCNH: true,
    wallet: {
        carteira: "12345678909",
        saldo: 1000
    }
});

//Types Aliases
type Input = string | User | Array<User>;

function prompt(input: Input) {
    if (typeof input === "string") {
        return input.trim();
    } else if (Array.isArray(input)) {
        return input.map(user => user.wallet?.carteira);
    }
    return input.wallet?.carteira;
}

prompt("Hello");
prompt({
    nome: "Ana",
    idade: 30,
    altura: 1.75,
    temCNH: true,
    wallet: {
        carteira: "12345678909",
        saldo: 1000
    }
});

//-----Union Types-------------------------------------------------------
enum TrafficLightType {
    Red,
    Yellow,
    Green
}

interface Yellow {
    color: TrafficLightType.Yellow;
    wait(): void;
}

interface Red {
    color: TrafficLightType.Red;
    stop(): void;
}

interface Green {
    color: TrafficLightType.Green;
    go(): void;
}

type TrafficLight = Red | Yellow | Green;

const trafficLight: TrafficLight = {
    color: TrafficLightType.Red,
    stop: () => console.log("Stop")
}

type Action = "create" | "update" | "delete";

interface UserAction {
    action: Action;
    payload: User;
}

function executeUserAction(action: UserAction) {
    switch (action.action) {
        case "create":
            console.log("create");
            break;
        case "update":
            console.log("update");
            break;
        case "delete":
            console.log("delete");
            break;
    }
}

executeUserAction({
    action: "create",
    payload: {
        nome: "Ana",
        idade: 30,
        altura: 1.75,
        temCNH: true,
        wallet: {
            carteira: "12345678909",
            saldo: 1000
        }
    }
});




//-------Tuplas-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

type Response = [number, string];
type Usuario = [nome: string, idade: number, email: string];

const usuario: Usuario = ["João", 30, "email"];

function getUser(): Usuario {
    return ["João", 30, "email"];
}


//-------Readonly Tuple-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

const usuarioReadonly: Readonly<Usuario> = ["João", 30, "email"];

// usuarioReadonly[0] = "Maria";
// usuarioReadonly[1] = 25;
// usuarioReadonly[2] = "[EMAIL_ADDRESS]";

function getUserReadonly(): Readonly<Usuario> {
    return ["João", 30, "email"];
}

//--------desestruturação em Tuplas---------------------------------------------------------------------------------------------------------------------------------------------------------------------
const [nomeUsuario, idadeUsuario, emailUsuario] = getUser();

//------------enum-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
enum Months {
    jan = "Janeiro",
    fev = "Fevereiro",
    mar = "Março",
    abr = "Abril",
    mai = "Maio",
    jun = "Junho",
    jul = "Julho",
    ago = "Agosto",
    set = "Setembro",
    out = "Outubro",
    nov = "Novembro",
    dez = "Dezembro"
}

//---------type intersections------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- 
interface Robot {
    material: string;
    fuel: string
}

interface Humanoid {
    nome: string;
    idade: number
}

type Android = Robot & Humanoid;

const android: Android = {
    material: "Metal",
    fuel: "Electric",
    nome: "Android",
    idade: 30
}

//------Union Types vs Intersections Types------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ 

type CpfOuCnpj = string | number;

function validarDocumento(documento: CpfOuCnpj) {
    if (typeof documento === "string") {
        console.log(documento.trim());
    } else if (typeof documento === "number") {
        console.log(documento.toFixed(2));
    }
}

const resultado = validarDocumento("12345678909");
const resultado2 = validarDocumento(12345678909);

//---------tipagem de funções------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ 

function somar(a: number, b: number): number {
    return a + b;
}

const subtrair = (a: number, b: number): number => {
    return a - b;
}

type Args = string | number | boolean;
function bootsrap(dirname: string, args?: Args[]): boolean {
    return true;
}

type MainFunction = (args: string[]) => void;

const main: MainFunction = function (args) {
    console.log(args)
}

interface Function {
    run(context: any): void;
    execute(): boolean;
    handle(req: Request, res: Response): void;
}

const funcs: Function = {
    run(context: any): void {
        console.log(context);
    },
    execute(): boolean {
        return true;
    },
    handle(req: Request, res: Response): void {
        console.log(req, res);
    }
}

function oldCustomLog(text: string, color: string = "green", time?: Date, author?: string){
    console.log(color, text);
    if (time) console.log("At", time.toLocaleTimeString());
    if (author) console.log("By", author);
}

oldCustomLog("Hello");
oldCustomLog("Hello", "red");
oldCustomLog("Hello", "red", new Date());
oldCustomLog("Hello", "red", new Date(), "Ana");

interface CustomLogOptions {
    color?: string
    time?: Date
    author?: string
}

function customLog(text: string, options: CustomLogOptions = {}): void{
    const {color="green", author, time} = options;
    console.log(color, text);
    if (time) console.log("At", time.toLocaleTimeString());
    if (author) console.log("By", author);
}

customLog("Hello");
customLog("Hello", { color: "red" });
customLog("Hello", { color: "red", time: new Date() });
customLog("Hello", { color: "red", time: new Date(), author: "Ana" });

//---------------------classes------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ 

class Player {
    private name: string;
    private health: number;

    constructor(name: string) {
        this.name = name;
        this.health = 100;
    }

    public getName(): string {
        return this.name;
    }

    public getHealth(): number {
        return this.health;
    }

    private die(damager?: Player): void {
        if (damager) {
            console.log(`${this.name} foi morto por ${damager.getName()}`);
        } else {
            console.log(`${this.name} morreu sozinho`);
        }
        return;
    }

    public damage(amount: number, damager?: Player): void{
        const updatedHealth = this.health - amount;
        
        console.log(
            damager ? `${damager.getName()} causou ${amount} de dano em ${this.name}` : `${this.name} tomou ${amount} de dano`
        );

        if (updatedHealth <= 0) {
            this.health = 0;
            this.die();
            return;
        }
        this.health = updatedHealth;
    }
}
const player1 = new Player("João");
const player2 = new Player("Ana");

player1.damage(10, player2);
player2.damage(20, player1);


class Animal {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    public getName(): string {
        return this.name;
    }

    public getAge(): number {
        return this.age;
    }

    public makeSound(): void {
        console.log("Animal sound");
    }
}

const animal = new Animal("Animal", 1);
animal.makeSound();

class Dog extends Animal {
    private breed: string;

    constructor(name: string, age: number, breed: string) {
        super(name, age); //Construtor da classe mãe 'Animal' chamado para 
        this.breed = breed;
    }

    public getBreed(): string {
        return this.breed;
    }

    //Sobreposição do método makeSound da classe mãe 'Animal'
    public makeSound(): void {
        console.log(`${this.name} está latindo: Au Au Au`);
    }
}

const dog = new Dog("Dog", 1, "Vira-lata");
dog.makeSound();

//classe cat herda da classe Animal
class Cat extends Animal {
    private color: string;

    constructor(name: string, age: number, color: string) {
        super(name, age);
        this.color = color;
    }

    public getColor(): string {
        return this.color;
    }

    public makeSound(): void {
        console.log(`${this.name} está miando: Mia Mia Mia`);
    }
}

const cat = new Cat("Cat", 1, "Siamês");
cat.makeSound();

//Interface de classe
interface Drivable {
    startEngine(): void;
    drive(): void;
}
//classe car implementa a interface Drivable
class Car implements Drivable {
    startEngine(): void {
        console.log("Engine started");
    }
    drive(): void {
        console.log("Driving");
    }
    ride(): void {
        console.log("Riding");
    }
}

const car = new Car();
car.startEngine();
car.drive();
car.ride();

//classe abstrata
abstract class Shape {
    abstract calculateArea(): number;
    abstract calculatePerimeter(): number;
    describe(): void {
        console.log("This is a shape");
    }
}

// const newShape = new Shape(); //Não é possivel instanciar uma classe abstrata

// classe circulo herda da classe abstrata Shape
class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    public calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }

    public calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }

    describe(): void {
        console.log("This is a circle");
    }
}

const circle = new Circle(5);

console.log(circle.calculateArea());
console.log(circle.calculatePerimeter());
console.log(circle.describe());

//protected members classes
class Person {
    protected name: string;
    protected age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    protected getAge(): number {
        return this.age;
    }
    protected introduce(): void {
        console.log(`My name is ${this.name} and I am ${this.age} years old`);
    }
}

class Student extends Person {
    private grade: number;

    constructor(name: string, age: number, grade: number) {
        super(name, age);
        this.grade = grade;
    }

    public study(): void {
        console.log(`${this.name} is studying`);
    }

    public introduce(): void {
        console.log(`My name is ${this.name} and I am ${this.getAge()} years old`);
    }
}

const person = new Person("John", 30);
const student = new Student("Jane", 20, 90);

// console.log(person.name); //protected member, só é possivel acessar dentro da classe e classes filhas
// console.log(person.getAge()); // private member, impossible to access from outside the class
// console.log(person.introduce()); // protected member, só é possivel acessar dentro da classe e classes filhas
// console.log(student.name); //protected member, só é possivel acessar dentro da classe e classes filhas
// console.log(student.getAge()); // private member, impossible to access from outside the class
console.log(student.introduce()); // protected member, só é possivel acessar dentro da classe e classes filhas
console.log(student.study()); // public member, possible to access from outside the class

//////// OVERLOAD FUNCTIONS /////////
//overload é quando você tem uma função com o mesmo nome, mas com parámetros diferentes

// overload signature (assinatura de sobrecarga)
function sum(a: number, b: number): number;
function sum(a: number, b: number, c: number): number;

// implementation signature (assinatura de implementação)
function sum(...numbers: number[]): number {
    //reduce é um método de array que reduz o array a um único valor
    //neste caso, soma todos os números do array
    //'a' é o acumulador, 'b' é o valor atual
    //0 é o valor inicial do acumulador
    return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2));
console.log(sum(1, 2, 3));
console.log(sum(1, 2, 3, 4));

/**
 * Exemplo de overload signature (assinatura de sobrecarga)
 * É quando você tem uma função com o mesmo nome, mas com parámetros diferentes
 * E a implementação da função é feita apenas uma vez
 */

/**
 * Criar uma nova data a partir de outra data
 */
function createDate(value: Date): Date;
/**
 * Criar uma nova data a partir de um número
 */
function createDate(value: number): Date;
/**
 * Criar uma nova data a partir de uma string
 */
function createDate(value: string): Date;

function createDate(value: Date | number | string): Date {
    return new Date(value);
}

createDate(new Date());
createDate(1234567890);

interface Person{
    name: string;
    age: number;
}
interface Dog {
    name: string;
    breed: string;
}
interface House{
    address: string;
    size: number;
}

function generate(type: "person"): Person;
function generate(type: "dog"): Dog;
function generate(type: "house"): House;
function generate(type: "person" | "dog" | "house"){
    switch(type){
        case "person":
            return {
                name: "John",
                age: 30
            };
        case "dog":
            return {
                name: "Dog",
                breed: "Vira-lata"
            };
        case "house":
            return {
                address: "Rua 1",
                size: 100
            };
    }
}

console.log(generate("person"));
console.log(generate("dog"));
console.log(generate("house"));


interface Component { id: string; label: string;}
interface Button extends Component {
    style: string;
}

interface SelectMenu extends Component {
    options: string[];
}

enum InputType { String, Number, Date, Email, Password };

interface Input extends Component {
    type: InputType;
}

function buildComponent(id: string, label: string, style: string): Button;
function buildComponent(id: string, label: string, options: string[]): SelectMenu;
function buildComponent(id: string, label: string, type: InputType): Input;
function buildComponent(id: string, label: string, arg: string | string[] | InputType){
    switch(typeof arg){
        case "string":
            return {
                id,
                label,
                style: arg
            };
        case "object":
            return {
                id,
                label,
                options: arg
            };
        case "number":
            return {
                id,
                label,
                type: arg
            };
    }
}
const button = buildComponent("mybutton", "Click me", "primary");
const selectMenu = buildComponent("mysel", "Options", ["Option 1", "Option 2", "Option 3"]);
const input = buildComponent("myinput", "My Input",InputType.Number );


interface Triangle {
    sidaA: number;
    sidaB: number;
    sidaC: number;
}
interface Equilateral extends Triangle {
    type: "equilateral";
}
interface Isosceles extends Triangle {
    type: "isosceles";
}
interface Scalene extends Triangle {
    type: "scalene";
}

type Triangles = Equilateral | Isosceles | Scalene;

function triangle(side: number): Equilateral;
function triangle(sideA: number,sideB: number): Isosceles;
function triangle(sideA: number,sideB: number,sideC: number): Scalene;
function triangle(a:number, b?: number, c?: number){
    if(c && b){
        return {
            type: "scalene",
            sidaA: a,
            sidaB: b,
            sidaC: c
        };
    }else if(b){
        return {
            type: "isosceles",
            sidaA: a,
            sidaB: b,
            sidaC: b
        };
    }else {
        return {
            type: "equilateral",
            sidaA: a,
            sidaB: b,
            sidaC: c
        };
    }
}
const myTriangle = triangle(1)

//----------overlod de construtor de classe------------
// em construtor de classes, não podemos mudar o retorno
//a assinatura deve ser feita antes do construtor
class PlayerOverload {
    public name: string;
    public nickname: string;
    public health: number;

    constructor(name: string, nickname: string) 
    constructor(name: string, health: number)
    constructor(name: string, arg: string | number){
        this.name = name;
        if(typeof arg === "string"){
            this.nickname = arg;
            this.health = 100;
        }else{
            this.health = arg;
            this.nickname = name;
        }
    }
}

const rincko = new PlayerOverload("Rincko", "RINCKOO");
const juliano = new PlayerOverload("Juliano",100);

console.log(rincko);
console.log(juliano);

//-------------type guards-------------
function printValue(value: string | number ){
    if (typeof value === "string"){
        //aqui o typeScript sabe que 'value' é uma string, por isso podemos acessar os metodos da string
        console.log(value.toUpperCase());
    }else{
        //aqui o typeScript sabe que 'value' é um number, por isso podemos acessar os metodos do number
        console.log(value.toFixed(2));
    }
}

class DogType{
    bark() {
        console.log("Au au!");
    }
}
class CatType{
    meow() {
        console.log("Miau!");
    }
}

function makeSound(animal: DogType | CatType){
    if(animal instanceof DogType){
        animal.bark();
    }else{
        animal.meow();
    }
}

interface Fish {
    swin: () => void;
}

interface Bird {
    fly: () => void;
}

function move(animal: Fish | Bird){
    if("fly" in animal){
        animal.fly();
    }else {
        animal.swin();
    }
}

//----proprios type guards----
interface Chef{
    cook(): void;
    certificate: string;
}
interface Teacher{
    teach(): void;
    diploma: string;
}
interface Driver{
    drive(): void;
    license: string;
}

type Professionals = Chef | Teacher | Driver;

function isChef(value: Professionals): value is Chef{
    return (value as Chef).cook !== undefined;
}
function isTeacher(value: Professionals): value is Teacher{
    return (value as Teacher).teach !== undefined;
}
function isDriver(value: Professionals): value is Driver{
    return (value as Driver).drive !== undefined;
}

function execute(professional: Professionals){
    if (isChef(professional)){
        professional.cook();
    }else if (isTeacher(professional)){
        professional.teach();
    }else if (isDriver(professional)){
        professional.drive();
    }
}

//proprios type guard em classes
class Professinals{
    isChef(): this is Chef{
        return this instanceof Chef;
    }
    isTeacher(): this is Teacher{
        return this instanceof Teacher;
    }
    isDriver(): this is Driver{
        return this instanceof Driver;
    }
}

class Chef extends Professinals{
    public cook(): void{};
    public certificate: string = "Chefe Chico"
}
class Teacher extends Professinals{
    public teach(): void{};
    public diploma: string = "Professor Juliano";
}
class Driver extends Professinals{
    public drive(): void{};
    public license: string = "Motorista Juliano"
}

function executeProfessional(professional: Professinals){
    if(professional.isChef()){
        professional.cook();
    }else if (professional.isTeacher()){
        professional.teach();
    }else if (professional.isDriver()){
        professional.drive();
    }
}

//------ Narrowing (refinamento de tipos) com Classes---------
//utilizamos os type guards e os operadores typeof, instanceof e in para refinar os tipos
//Exemplo1
class AnimalType {
  
  constructor(public name: string) {}

  protected getCommonInfo() {
    return `${this.name} está em estado crítico!`;
  }
}

class DogType2 extends AnimalType {
  bark() {
    return `${this.name} late alto! Au Au!`;
  }

  //Método que usa lógica interna
  getDogInfo() {
    return `${this.getCommonInfo()} Ele está latindo!`;
  }
}

class CatType2 extends AnimalType {
  meow() {
    return `${this.name} mia baixinho!`;
  }

  //Método que usa lógica interna
  getCatInfo() {
    return `${this.getCommonInfo()} Ele está miando!`;
  }
}

function processAnimal2(animal: DogType2 | CatType2) {
  // instanceof confirma se é DogType ou CatType
  if (animal instanceof DogType2) {
    // Dentro deste bloco, 'animal' é garantido como DogType
    console.log(animal.bark());     // ? Dog-specific method
    console.log(animal.getDogInfo()); // ? Dog-specific method

  } else if (animal instanceof CatType2) {
    // Dentro deste bloco, 'animal' é garantido como CatType
    console.log(animal.meow());     // ? Cat-specific method
    console.log(animal.getCatInfo()); // ? Cat-specific method
  }
}

const lassie2 = new DogType2("Lassie");
const whiskas2 = new CatType2("Whiskas");

processAnimal2(lassie2);
processAnimal2(whiskas2);

//-------- Narrowing com interfaces---------
//Exemplo1
interface Square {
  kind: "square";
  size: number;
}

interface Circle2 {
  kind: "circle";
  radius2: number;
}

type Shape2 = Square | Circle2;

function getArea(shape: Shape2) {
  // 'kind' é a chave de discriminação
//   if (shape.kind === "square") {
//     return shape.size * shape.size;  // ? TypeScript sabe que é Square
//   } else {
//     return Math.PI * shape.radius2 ** 2; // ? TypeScript sabe que é Circle
//   }
    //propriedade ou metodo especifico da interface ou classe
    if("radius2" in shape){
        return Math.PI * shape.radius2 ** 2;
    }else{
        return shape.size * shape.size;
    }
}

const square3: Square = { kind: "square", size: 5 };
const circle3: Circle2 = { kind: "circle", radius2: 3 };

console.log(getArea(square3));
console.log(getArea(circle3));

//----tipos genericos-----
//os tipos genericos são usados para criar componentes que podem operar com uma variedade de tipos
//representado por <T>
//Exemplo1
interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

// Exemplo de uso com string
const stringResponse: ApiResponse<string> = {
  data: "Hello World",
  message: "Success",
  success: true
};

// Exemplo de uso com number
const numberResponse: ApiResponse<number> = {
  data: 123,
  message: "Success",
  success: true
};

// Exemplo de uso com objeto
interface UserResponse {
  id: number;
  name: string;
}

const userResponse: ApiResponse<UserResponse> = {
  data: { id: 1, name: "John" },
  message: "Success",
  success: true
};

//-----------Record-----------
// record é um tipo que permite criar objetos com tipos genericos
// Exemplo1
type Settings = Record<string, string>;
const settings: Settings = {
  name: "John",
  age: "30"
};

type Offsets = Record<number, string>;

const offsets: Offsets = {
    0.4: "red",
    "2.5": "green"
}

interface Route {
    path: string
    children?: Routes
}
type Routes = Record<string, Route>

const routes: Routes = {
    home: { path: "/home" },
    children: { path: "/children",
    }
}

type Dictionary = Record<string, number | string | boolean>
const dict: Dictionary = {
    name: "John",
    age: 30,
    isStudent: true
}

// anotation, as e satisfies
// annotation: e a forma de type annotation com os dois pontos
// as: e a forma de type assertion com a palavra reservada as
// satisfies: e a forma de type assertion com a palavra reservada satisfies
// a diferenca entre as e satisfies e que satisfies so verifica se o tipo satisfaz a interface, nao altera o tipo


// anotation
const name1: string = "John";

// as
const name2 = "John" as string;

// satisfies
const name3 = "John" satisfies string;

// diferencia entre as e satisfies
const user = {
    name: "John",
    age: 30
} as const;

const user1 = {
    name: "John",
    age: 30
} satisfies {name: string, age: number};


type Footer = string | {
    text: string, iconURL?: string
}
const footerA: Footer = {
    text: "Administração",
    iconURL: "https://exemplo.com/icone.png"
};
const footerB = {
    text: "Administração"
} as Footer;
const footerC = {
    text: "Administração"
} satisfies Footer;

type Cooldowns = Record<string, number>;
const cooldowns: Cooldowns = {
    heal: 1000,
    speed: 500
} satisfies Cooldowns;
//aqui o typescript nao consegue inferir que o tipo de cooldowns e Cooldowns, ??????? precisamos fazer uma type assertion
//a diferenca entre as e satisfies e que satisfies so verifica se o tipo satisfaz a interface, nao altera o tipo
//como vimos nos exemplos anteriores

//-------- Optional Chaining --------
//O optional chaining é usado para acessar propriedades de objetos que podem ser nulos ou indefinidos
//represented by ?. 

interface User {
    name: string;
    address?: {
        street: string;
        city: string;
    };
}

const user1: User = {
    name: "John",
    address: {
        street: "123 Main St",
        city: "New York"
    }
};

const user2: User = {
    name: "Jane"
};

// Acesso seguro com optional chaining
console.log(user1.address?.street); // "123 Main St"
console.log(user2.address?.street); // undefined (sem erro)

// -------- Nullish Coalescing --------
// O nullish coalescing é usado para fornecer um valor padrão quando uma variável é nula ou indefinida
// represented by ??

const name1: string | null = null;
const name2: string | null = "John";

const displayName1 = name1 ?? "Unknown"; // "Unknown"
const displayName2 = name2 ?? "Unknown"; // "John"

// Combinação com optional chaining
const user3: User = {
    name: "Bob",
    address: {
        street: "456 Elm St"
    }
};

const city = user3.address?.city ?? "Unknown City";
console.log(city); // "Unknown City"
