import Button from "../../../components/ui/Button";

const CartTotal = ({ subTotal, totalAmount }) => {
    return (
        <>
            <div className="cart-total border d-flex flex-column gap-2">
                <div className="header-table p-2">
                    <p className="text-center">Cart total</p>
                </div>
                <div className="p-2">
                    <div className="d-flex justify-content-between">
                        <p>Subtotal</p>
                        <p className="fw-bold">$ {subTotal}</p>
                    </div>
                    <div className="border-bottom my-4"></div>
                    <div className="border rounded-4 p-2 d-flex justify-content-between align-items-center">
                        <small className="pt-1 fs-6">Enter coupon code</small>
                        <button className="text-blue-950">Apply</button>
                    </div>
                    <div className="border-bottom my-4"></div>
                    <div className="border d-flex justify-between rounded-3 p-2 rounded-4">
                        <label for="cars" className="pl-3">Country</label>
                        <select name="" id=""></select>
                    </div>
                    <div className="d-flex justify-between">
                        <p>Total amount</p>
                        <p className="fw-bold">$ {totalAmount}</p>
                    </div>
                    <div className="w-100 text-center">
                        <Button value={"Proceed to ckeckout"} className="w-100"/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CartTotal