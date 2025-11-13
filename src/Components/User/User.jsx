import React from 'react'
import { useParams } from 'react-router-dom';

function User() {
    const { userid } = useParams();
  return (
    <div className="py-4 text-white bg-gray-600 text-center">
      User: {userid}
    </div>
  )
}

export default User
