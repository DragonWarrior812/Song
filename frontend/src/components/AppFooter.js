import React from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {
  return (
    <CFooter className="px-4">
      <div className="ms-auto">
        <span className="ms-1">&copy; { new Date().getFullYear() }</span>
        <span className="me-1">&nbsp;&nbsp;Powered by</span>
        <a href="#" target="_blank" rel="noopener noreferrer">
          American OutfitPack
        </a>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
