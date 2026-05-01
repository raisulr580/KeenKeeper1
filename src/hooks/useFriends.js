import { useState, useEffect } from 'react'
import friendsData from '../data/friends.json'

export function useFriends() {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => { setFriends(friendsData); setLoading(false) }, 900)
    return () => clearTimeout(t)
  }, [])
  return { friends, loading }
}