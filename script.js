function sayMyName(){
    console.log("my name is rishabh chaturvedi");
}

async function callSetTimeOut(){
    setTimeout(sayMyName, 5000);
}
// callSetTimeOut();

// let promise1 = new Promise(sayMyName);
// let promise2 = new Promise(callSetTimeOut);


async function getData(){
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
}
getData();


async function postData(){
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        console.log(data);
    })
}
postData();

async function updateData(){
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PUT',
        body: JSON.stringify({
            id: 1,
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then((response) => response.json())
    .then((data) => console.log(data))
}
updateData();

async function patchData(){
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PATCH',
        body: JSON.stringify({
            title: 'foo',
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then((response) => response.json())
    .then((json) => console.log(json));
}
patchData();

async function deleteData(){
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'DELETE',
    });
}
deleteData();


// async function getData(){
//     let response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
//     let data = await response.json();
//     console.log(data);

//     response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     data = await response.json();
//     console.log(data);

//     response = await fetch("https://example.org/products.json");
//     data = await response.json();
//     console.log(data);
// }
// getData();