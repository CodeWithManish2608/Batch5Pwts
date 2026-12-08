class BankAccount {
    private balance = 1000
    private withdraw = 500

    getBalance()
    {
        return this.balance
    }

    WithdrawAmount()
    {
        return this.withdraw
    }

}

const ac = new BankAccount()
console.log(ac.getBalance())
console.log(ac.WithdrawAmount())