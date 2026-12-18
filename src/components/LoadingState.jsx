import React from 'react';

export default function LoadingState({ message = 'Finding the good stuff...' }) {
  return <div className="state-message"><span className="loader" />{message}</div>;
}
