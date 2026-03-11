import { gql } from '@apollo/client'

export const GET_CHATS_SUBSCRIPTION = gql`
  subscription GetChats($userId: uuid!) {
    chats(where: { user_id: { _eq: $userId } }, order_by: { created_at: desc }) {
      id
      created_at
    }
  }
`

export const CREATE_CHAT_MUTATION = gql`
  mutation CreateChat($userId: uuid!) {
    insert_chats_one(object: { user_id: $userId }) {
      id
      created_at
    }
  }
`

export const GET_MESSAGES_SUBSCRIPTION = gql`
  subscription GetMessages($chatId: uuid!) {
    messages(where: { chat_id: { _eq: $chatId } }, order_by: { created_at: asc }) {
      id
      content
      sender
      created_at
    }
  }
`

export const SEND_MESSAGE_MUTATION = gql`
  mutation SendMessage($chatId: uuid!, $content: String!) {
    sendMessage(chat_id: $chatId, content: $content) {
      id
      content
      sender
      created_at
    }
  }
`