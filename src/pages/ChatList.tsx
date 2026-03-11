import { useState } from 'react'
import { useSubscription, useMutation } from '@apollo/client'
import { useUserData } from '@nhost/react'
import { Link } from 'react-router-dom'
import { Plus, MessageCircle, Calendar } from 'lucide-react'
import Layout from '../components/Layout'
import { GET_CHATS_SUBSCRIPTION, CREATE_CHAT_MUTATION } from '../graphql/queries'

interface Chat {
  id: string
  created_at: string
}

export default function ChatList() {
  const user = useUserData()
  const [isCreating, setIsCreating] = useState(false)

  const { data, loading, error } = useSubscription(GET_CHATS_SUBSCRIPTION, {
    variables: { userId: user?.id },
    skip: !user?.id,
  })

  const [createChat] = useMutation(CREATE_CHAT_MUTATION, {
    onCompleted: () => setIsCreating(false),
    onError: () => setIsCreating(false),
  })

  const handleCreateChat = async () => {
    if (!user?.id || isCreating) return
    setIsCreating(true)
    try {
      await createChat({ variables: { userId: user.id } })
    } catch (error) {
      console.error('Error creating chat:', error)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">Error loading chats: {error.message}</div>
        </div>
      </Layout>
    )
  }

  const chats = data?.chats || []

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Your Chats</h1>
          <button
            onClick={handleCreateChat}
            disabled={isCreating}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {isCreating ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            ) : (
              <Plus className="h-4 w-4 mr-2" />
            )}
            New Chat
          </button>
        </div>

        {chats.length === 0 ? (
          <div className="text-center py-12">
            <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No chats</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating a new chat.</p>
            <div className="mt-6">
              <button
                onClick={handleCreateChat}
                disabled={isCreating}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {isCreating ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                New Chat
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {chats.map((chat: Chat) => (
                <li key={chat.id}>
                  <Link
                    to={`/chat/${chat.id}`}
                    className="block hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <MessageCircle className="h-5 w-5 text-gray-400 mr-3" />
                          <p className="text-sm font-medium text-blue-600 truncate">
                            Chat {chat.id.slice(0, 8)}
                          </p>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(chat.created_at)}
                        </div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Layout>
  )
}