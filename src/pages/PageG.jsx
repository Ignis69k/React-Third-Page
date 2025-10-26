import React from 'react'
import { BatteryLow, FlameKindling, TriangleAlert } from 'lucide-react'
import { GiEnergySword } from 'react-icons/gi'

function PageG() {
    return (
        <div className='w-8/12 mx-auto mt-4 border border-gray-600 rounded-xl p-8 shadow-2xl flex flex-col'>
            <label><BatteryLow className='text-red-500 text-5xl' />First Name - Last Name</label>
            <input type="text" className='border rounded p-2 mt-4' placeholder='First Name - Last Name' />
            <label className='mt-4'><TriangleAlert className='text-yellow-500 text-5xl' />Age</label>
            <input type="text" className='border rounded p-2 mt-4' placeholder='Age' />
            <label className='mt-4'><GiEnergySword className='text-red-500 text-5xl' />Gender</label>
            <div>
                <input type="radio" value="Male" name='gender' /> ชาย
                <input type="radio" value="Female" name='gender'/> หญิง
                <input type="radio" value="LGBTQ+" name='gender'/> LGBTQ+
            </div>
            <label className='mt-4'><FlameKindling className='text-red-500 text-5xl' />Province</label>
            <select className='border rounded p-2 mt-4'>
                <option value="1">กรุงเทพ</option>
                <option value="2">เชียงใหม่</option>
                <option value="3">เชียงราย</option>
                <option value="4">ภูเก็ต</option>
                <option value="5">นครพนม</option>
            </select>
        </div>
    )
}

export default PageG