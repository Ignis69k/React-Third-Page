import React from 'react'
import { useState } from 'react'

function PageE() {
    //money = ชื่อของ variable
    //setMoney = ไว้บอกว่าจะเปลี่ยนค่าของ variable ที่เซ็ตไว้ข้างหน้าและต้องผ่าน Function นี้อย่างเดียว
    const [money, setMoney] = useState('')
    const [person, setPerson] = useState('')
    const [moneyS, setMoneyS] = useState('0.00')

    //every function must do outside of return
    const handlePersonChange = (e) => {
        setPerson(e.target.value)
    }
    const handleMoneyS = () => {
        if (money === '' || person === '' || person === '0') {
            alert('กรุณากรอกข้อมูลเพิ่มเติม')
            return
        } 
        let moneS = parseFloat(money) / parseInt(person)
        setMoneyS(moneS.toLocaleString("th-TH",{
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }))
    }
    const clearfield = () => {
        setMoney('')
        setPerson('')
        setMoneyS('0.00')
    }
    const randomValue = () => {
        setMoney(Math.floor(Math.random() * 100000))
        setPerson(Math.floor(Math.random() * 100))
        handleMoneyS()
    }

    return (
        <div className='w-8/12 mx-auto mt-4 border border-gray-600 rounded-xl p-8 shadow-2xl flex flex-col'>
            <h1 className='mx-auto text-2xl font-bold mb-2 text-amber-400'>OwO UwU</h1>
            <label>Gimme Ur money</label>
            <input type="number" value={money} onChange={(e) => { setMoney(e.target.value) }} className='border rounded p-2' placeholder='Money' />
            <label className='mt-6'>how much</label>
            <input type="number" value={person} onChange={handlePersonChange} className='border rounded p-2' />
            <button onClick={handleMoneyS} className='mt-6 border border-blue-500 bg-blue-500 rounded-xl p-2 text-white'>Send</button>
            <button onClick={clearfield} className='mt-6 border border-red-500 bg-red-500 rounded-xl p-2 text-white'>Cancel</button>
            <button onClick={randomValue} className='mt-6 border border-amber-500 bg-amber-500 rounded-xl p-2 text-violet-500'>random Value</button>
            <h1 className="mx-auto text-4xl font-bold mt-6 text-emerald-600">money: {moneyS}</h1>
        </div>
    )
}

export default PageE