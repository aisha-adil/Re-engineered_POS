import { useState, useEffect } from 'react';

export default function Dashboard() {
    const [cart, setCart] = useState([]);
    const [products, setProducts] = useState([
        // Fallback data if backend off
        { _id: '1', name: 'Apple', price: 0.60, stockQuantity: 200 },
        { _id: '2', name: 'Banana', price: 0.40, stockQuantity: 150 },
        { _id: '3', name: 'Orange', price: 0.80, stockQuantity: 100 },
    ]);

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item._id === product._id);
            if (existing) {
                return prev.map(item => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <div className="grid grid-cols-3 gap-6 h-[calc(100vh-100px)]">
            <div className="col-span-2 bg-white rounded-lg shadow-md p-4 overflow-auto">
                <h2 className="text-2xl font-bold mb-4 text-slate-800">Products</h2>
                <div className="grid grid-cols-4 gap-4">
                    {products.map(p => (
                        <div key={p._id}
                            onClick={() => addToCart(p)}
                            className="cursor-pointer bg-slate-50 border border-slate-200 p-4 rounded-lg hover:shadow-lg transition flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-full mb-2 flex items-center justify-center text-2xl">📦</div>
                            <h3 className="font-semibold text-slate-700">{p.name}</h3>
                            <p className="text-green-600 font-bold">${p.price.toFixed(2)}</p>
                            <span className="text-xs text-slate-500">Stock: {p.stockQuantity}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-4 flex flex-col">
                <h2 className="text-2xl font-bold mb-4 text-slate-800 border-b pb-2">Current Sale</h2>
                <div className="flex-1 overflow-auto space-y-2">
                    {cart.map(item => (
                        <div key={item._id} className="flex justify-between items-center p-2 hover:bg-slate-50 rounded">
                            <div>
                                <p className="font-medium text-slate-700">{item.name}</p>
                                <p className="text-xs text-slate-500">${item.price.toFixed(2)} x {item.quantity}</p>
                            </div>
                            <span className="font-bold text-slate-800">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                    {cart.length === 0 && <p className="text-slate-400 text-center italic mt-10">Cart is empty</p>}
                </div>
                <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between text-xl font-bold mb-4 text-slate-900">
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg shadow transition">
                        COMPLETE SALE (SPACE)
                    </button>
                </div>
            </div>
        </div>
    );
}
