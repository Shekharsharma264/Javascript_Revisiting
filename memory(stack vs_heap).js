// Stack (primitive), Heap(non-primitive)


// For primitive datatypes,Stack gives a copy of the datatype and whatever changes we do they done into the copy.
let oldLaptop="Lenovo Thinkpad"
let newLaptop=oldLaptop
newLaptop="Hp Victus"
console.log(oldLaptop);
console.log(newLaptop);



// For Non-primitive datatypes,Heap directly gives the reference of original value,so changes directly applied into the original value.
let userOne={
    email:"userOne@gmail.com",
    upi:"userOne@ybl"
}
let userTwo=userOne
userTwo.email="Chandu@gmail.com"
console.log(userOne.email);
console.log(userTwo.email);