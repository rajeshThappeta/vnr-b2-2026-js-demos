// Make request to an API
function getPosts() {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((posts) => console.log(posts))
    .catch((err) => console.log("err is ", err));
}

//call
//getPosts()

async function getUsers() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await res.json();
    console.log(users);
  } catch (err) {}
}

getUsers();

console.log("hello");

// JSON (JavaScript Object Notation- Neutral data format)

//JS object
let person = {
  pid: 100,
  name: "ravi",
  address: {
    city: "hyd",
  },
};

// JSON(text representation) / XML
let personJson = {
  pid: 100,
  name: "ravi",
  address: {
    city: "hyd",
  },
};
// {age:100}
