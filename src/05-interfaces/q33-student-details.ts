interface StudentDetails {
  name: string;
  age: number;
  address: string;
}

let student: StudentDetails = {
  name: "Anil KC",
  age: 21,
  address: "Kathmandu"
};

console.log("Name: " + student.name);
console.log("Age: " + student.age);
console.log("Address: " + student.address);
