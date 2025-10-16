import React from 'react'

export const Card = ({ children, title }) => (
  <div className="card d-flex flex-column gap-3 p-4">
    <h3 className="card-title">{title}</h3>
    {children}
  </div>
)
