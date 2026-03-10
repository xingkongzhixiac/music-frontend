import React, { useState } from 'react';
import style from './AddTransaction.module.css';

interface Props {
    onAdd: (text: string, amount: number) => void;
}

const AddTransaction: React.FC<Props> = ({ onAdd }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text || amount === 0) return;
        onAdd(text, amount);
        setText('');
        setAmount(0);
    }

    return (
        <div className={style.container}>
            <h3 className={style.title}>添加新交易</h3>
            <form onSubmit={handleSubmit}>
                <div className={style.formControl}>
                    <label>内容</label>
                    <input
                        type="text"
                        value={text}
                        onChange={e => setText(e.target.value)}
                        placeholder="请输入交易内容"
                    />
                </div>
                <div className={style.formControl}>
                    <label>金额<br />(正数表示收入，负数表示支出)</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={e => setAmount(Number(e.target.value))}
                        placeholder="请输入交易金额"
                    />
                </div>
            </form>
        </div>
    )
}

export default AddTransaction;