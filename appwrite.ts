import { Client, Account, ID } from "appwrite"

const client = new Client()
client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("66c35ae90013006e3f71")

export const account = new Account(client)
export { ID }