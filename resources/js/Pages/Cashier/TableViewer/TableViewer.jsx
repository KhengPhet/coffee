import React from 'react'

const tables = [
    { id: 1, name: 'Table 1', status: 'free' },
    { id: 2, name: 'Table 2', status: 'busy' },
    { id: 3, name: 'Table 3', status: 'free' },
    { id: 4, name: 'Table 4', status: 'busy' },
]

const TableViewer = () => {
    return (
        <div className='grid grid-cols-2 gap-3 p-4'>
            {tables.map(t => (
                <div key={t.id} className={`h-[80px] rounded-xl border flex flex-col items-center justify-center ${t.status === 'busy' ? 'bg-red-100 border-red-400' : 'bg-green-100 border-green-400'}`}>
                    <p className="font-bold">{t.name}</p>
                    <p className="text-sm">
                        {t.status === 'busy' ? 'Occupied' : 'Available'}
                    </p>
                </div>
            ))}
        </div>
    )
}

export default TableViewer
