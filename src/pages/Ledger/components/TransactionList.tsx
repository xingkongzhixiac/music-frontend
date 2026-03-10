import React from 'react';
import style from './TransactionList.module.css'

interface Props{
    list: { id: number; text: string; amount: number }[];
    onDelete: (id: number) => void;
}

const TransactionList: React.FC<Props> = ({ list, onDelete }) => {
    return (
        <div>
            <h3 className={style.title}>交易记录</h3>
            <ul className={style.list}>
                {list.map(item => (
                    <li key={item.id}
                    className={`${style.item} ${item.amount > 0 ? style.plus : style.minus}`}
                    >
                        <span>{item.text}</span>
                        <span>
                            {item.amount > 0 ? '+':''}{item.amount}
                        </span>
                        <button
                            className={style.deleteBtn}
                            onClick={() => onDelete(item.id)}                        
                        >x</button>
                    </li>
                ))}
            </ul>
        </div>
    )
};

export default TransactionList;