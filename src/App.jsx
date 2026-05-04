import SearchComponent from './SearchComponent'

const App = () => {
  const notifications = [
    {
      type: 'success',
      message: 'Payment completed',
      user: { name: 'Ashwini' },
      isImportant: true,
    },
    {
      type: 'error',
      message: 'Transaction failed',
      user: { name: 'Kannan' },
      isImportant: false,
    },
    {
      type: 'warning',
      message: 'Password expiring soon',
      user: { name: 'Abi' },
      isImportant: true,
    },
    {
      type: 'info',
      message: 'New update available',
      user: { name: 'Kumaran' },
      isImportant: false,
    },
    {
      type: 'success',
      message: 'Profile updated',
      user: { name: 'Thiru' },
      isImportant: true,
    },
  ]

  return (
    <div>
      <h2>Notification</h2>
      <SearchComponent data={notifications} />
    </div>
  )
}

export default App
