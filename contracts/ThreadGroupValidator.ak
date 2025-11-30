use aiken/transaction.{ScriptContext, Transaction}
use aiken/list

type Datum {
  owner: ByteArray
}

type Redeemer {
  msg: ByteArray
}

validator {
  fn thread_validator(datum: Datum, _redeemer: Redeemer, context: ScriptContext) -> Bool {
    let tx = context.transaction
    let signatories = tx.extra_signatories
    
    // Check if the owner signed the transaction
    list.has(signatories, datum.owner)
  }
}

