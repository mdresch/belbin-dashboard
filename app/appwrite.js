import { Client, Account } from 'appwrite';

export const client = new Client();

client
    .setEndpoint('https://fra.cloud.appwrite.io/v1')
    .setProject('66c35ae90013006e3f71'); // Replace with your project ID

export const account = new Account(client);
export { ID } from 'appwrite';
