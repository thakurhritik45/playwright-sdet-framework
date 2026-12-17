import {test, expect, request,} from '@playwright/test'
import apiUser from '../data/apiUser.json';

// test("GET - get all users",async({request})=>{
//     const response = await request.get('https://jsonplaceholder.typicode.com/users');
//     const users: object[] = await response.json();
//     for(const user of users) {
//         console.log(user);
//     }
//     expect(response.status()).toBe(200);
// })

// test('GET - get single user',async ({request})=>{
//     const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
//     const user =await response.json();
//     expect(user.name).toBe('Leanne Graham');
//     expect(user.email).toContain('@');
//     expect(response.status()).toBe(200);
// })

test('POST - add user',async ({request})=>{
    const response = await request.post('https://jsonplaceholder.typicode.com/users',{data: apiUser});
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.name).toBe(apiUser.name);
    console.log(body);
})

// test('PUT - update data',async ({request})=>{
//     const updatedUser = {
//         name: "Updated name",
//         userName: "updated",
//         email: "updated@test.com"
//     }

//     const updatedResponse = await request.put('https://jsonplaceholder.typicode.com/users/1',{data: updatedUser});
//     //expect(updatedResponse.statusText()).toBe(200);
//     const updatedBody = await updatedResponse.json();
//     expect(updatedBody.name).toBe(updatedUser.name);
// })

// test('DELETE - delete user data', async ({request})=>{
//     const response = await request.delete('https://jsonplaceholder.typicode.com/users/1');
//     expect(response.status()).toBe(200);
// })