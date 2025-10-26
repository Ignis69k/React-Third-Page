import React, { useState } from 'react';

/**
 * PageF Component
 * This component renders a user information form and displays the submitted data.
 */
function PageF() {
    // --- State for Form Inputs ---
    const [fullName, setFullName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [province, setProvince] = useState(''); // Empty string to match the default option

    // --- State for Displaying Data ---
    // This state holds the data that is shown in the results area
    const [showData, setShowData] = useState({
        fullName: '-',
        age: '-',
        gender: '-',
        province: '-',
    });

    // --- Event Handlers ---

    /**
     * Handles the form submission.
     * Updates the 'showData' state with the current form values.
     */
    const handleShowData = (e) => {
        e.preventDefault(); // Prevent default form submission which reloads the page
        setShowData({
            fullName: fullName || '-', // Use '-' as default if field is empty
            age: age || '-',
            gender: gender || '-',
            province: province || '-',
        });
    };

    /**
     * Handles the clear button click.
     * Resets all form inputs and the displayed data.
     */
    const handleClearData = () => {
        // Clear form inputs
        setFullName('');
        setAge('');
        setGender('');
        setProvince('');

        // Clear displayed data
        setShowData({
            fullName: '-',
            age: '-',
            gender: '-',
            province: '-',
        });
    };

    // List of provinces for the select dropdown
    const provinces = [
        'กรุงเทพ',
        'เชียงใหม่',
        'เชียงราย',
        'ภูเก็ต',
        'นครพนม',
    ];

    return (
        <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-xl">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
                แบบฟอร์มข้อมูลผู้ใช้
            </h1>

            {/* --- Input Form --- */}
            <form onSubmit={handleShowData}>
                <div className="space-y-6">
                    {/* Full Name */}
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                            ชื่อ-นามสกุล
                        </label>
                        <input
                            type="text"
                            id="fullName"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="กรอกชื่อและนามสกุล"
                        />
                    </div>

                    {/* Age */}
                    <div>
                        <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
                            อายุ
                        </label>
                        <input
                            type="number"
                            id="age"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="กรอกอายุ"
                        />
                    </div>

                    {/* Gender */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">เพศ</label>
                        <div className="mt-2 flex flex-wrap gap-4">
                            {['ชาย', 'หญิง', 'LGBTQ+'].map((gen) => (
                                <div key={gen} className="flex items-center">
                                    <input
                                        type="radio"
                                        id={gen}
                                        name="gender"
                                        value={gen}
                                        checked={gender === gen}
                                        onChange={(e) => setGender(e.target.value)}
                                        className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                    />
                                    <label htmlFor={gen} className="ml-2 block text-sm text-gray-900">
                                        {gen}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Province */}
                    <div>
                        <label htmlFor="province" className="block text-sm font-medium text-gray-700 mb-1">
                            จังหวัด
                        </label>
                        <select
                            id="province"
                            value={province}
                            onChange={(e) => setProvince(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 bg-white"
                        >
                            <option value="" disabled>-- เลือกจังหวัด --</option>
                            {provinces.map((prov) => (
                                <option key={prov} value={prov}>
                                    {prov}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* --- Action Buttons --- */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                    <button
                        type="submit"
                        className="w-full sm:w-1/2 py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
                    >
                        แสดงข้อมูล (Show Data)
                    </button>
                    <button
                        type="button"
                        onClick={handleClearData}
                        className="w-full sm:w-1/2 py-3 px-4 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition duration-200"
                    >
                        ล้างข้อมูล (Clear Data)
                    </button>
                </div>
            </form>

            {/* --- Results Section --- */}
            <div className="mt-10 border-t border-gray-200 pt-6">
                <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
                    ผลลัพธ์ที่แสดง
                </h2>
                <div className="space-y-4 rounded-lg bg-gray-50 p-6">
                    <div className="flex justify-between">
                        <span className="font-medium text-gray-600">ชื่อ-นามสกุล:</span>
                        <span className="font-mono text-gray-900">{showData.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-medium text-gray-600">อายุ:</span>
                        <span className="font-mono text-gray-900">{showData.age}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-medium text-gray-600">เพศ:</span>
                        <span className="font-mono text-gray-900">{showData.gender}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="font-medium text-gray-600">จังหวัด:</span>
                        <span className="font-mono text-gray-900">{showData.province}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

/**
 * Main App Component
 * This component provides the overall page layout and renders the PageF form.
 */
export default function App() {
    return (
        // Main container to center the form on a light gray background
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <PageF />
        </div>
    );
}
