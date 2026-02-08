import React from 'react'
import AppLayout from '../../Layouts/AppLayout'
import HomeDashboard from '../../Components/HomeDashboard'

const Dashboard = () => {
  return (
    <div >
      <HomeDashboard/>
    </div>
  )
}

Dashboard.layout = page => <AppLayout>{page}</AppLayout>
Dashboard.title = 'Dashboard'

export default Dashboard
