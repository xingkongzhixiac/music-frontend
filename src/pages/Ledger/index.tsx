import React, { useState, useEffect, useMemo } from 'react';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import styles from './index.module.css';

interface Transaction {
    id: number;
    text: string;
    amount: number;
}

const LedgerPage: React.FC = () => {
    const [transactions, setTransactions] = useState<Transaction[]>(() => {
        const saved = localStorage.getItem('my_ledger');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('my_ledger', JSON.stringify(transactions));
    }, [transactions]);

    const total = useMemo(() => {
        return transactions.reduce((acc, item) => acc + item.amount, 0).toFixed(2);
    }, [transactions]);

    const handleAdd = (text: string, amount: number) => {
        const newItem = {
            id: Math.floor(Math.random() * 1000000),
            text,
            amount
        };
        setTransactions([...transactions, newItem]);
    };

    const handleDelete = (id: number) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.headerTitle}>💰 个人记账本</h2>

            <div className={styles.balanceContainer}>
                <h4 className={styles.balanceLabel}>当前余额</h4>
                <h1 className={`${styles.balanceAmount} ${Number(total) >= 0 ? styles.positive : styles.negative}`}>
                    ${total}
                </h1>
            </div>

            <TransactionList list={transactions} onDelete={handleDelete} />

            <AddTransaction onAdd={handleAdd} />
        </div>
    );
};

export default LedgerPage;