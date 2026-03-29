import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addLead } from '../../../redux/slices/leadsSlice'

export default function LeadForm() {
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (!email) return
    // id will be assigned by json-server
    dispatch(addLead({ name, email }))
    setName('')
    setEmail('')
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Add Lead</button>
    </form>
  )
}