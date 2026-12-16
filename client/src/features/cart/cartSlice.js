import{createSlice,createSelector}from'@reduxjs/toolkit';
const slice=createSlice({name:'cart',initialState:{items:[],couponCode:null,discountPercent:0},reducers:{
addToCart(s,{payload:{product,quantity=1}}){let stock=Number(product.stock)||0;if(!stock)return;let i=s.items.find(x=>x.id===product.id);if(i)i.quantity=Math.min(stock,i.quantity+quantity);else s.items.push({id:product.id,title:product.title,price:Number(product.price),image:product.image,stock,quantity:Math.min(stock,Math.max(1,quantity))})},
removeFromCart(s,a){s.items=s.items.filter(x=>x.id!==a.payload)},
increaseQuantity(s,a){let i=s.items.find(x=>x.id===a.payload);if(i&&i.quantity<i.stock)i.quantity++},
decreaseQuantity(s,a){let i=s.items.find(x=>x.id===a.payload);if(i){i.quantity--;if(i.quantity<1)s.items=s.items.filter(x=>x.id!==a.payload)}},
updateQuantity(s,a){let i=s.items.find(x=>x.id===a.payload.id);if(i)i.quantity=Math.min(i.stock,Math.max(1,Number(a.payload.quantity)||1))},
applyCoupon(s,a){let c=String(a.payload).trim().toUpperCase();if(c==='WEB10'){s.couponCode=c;s.discountPercent=10}if(c==='SEM5'){s.couponCode=c;s.discountPercent=15}},
clearCart(s){s.items=[];s.couponCode=null;s.discountPercent=0}
}});
export const{addToCart,removeFromCart,increaseQuantity,decreaseQuantity,updateQuantity,applyCoupon,clearCart}=slice.actions;
export const selectCartItems=s=>s.cart.items;
export const selectCartCount=createSelector([selectCartItems],a=>a.reduce((n,x)=>n+x.quantity,0));
export const selectSubtotal=createSelector([selectCartItems],a=>a.reduce((n,x)=>n+Number(x.price)*x.quantity,0));
export const selectDiscount=createSelector([selectSubtotal,s=>s.cart.discountPercent],(n,p)=>n*p/100);
export const selectTotal=createSelector([selectSubtotal,selectDiscount],(n,d)=>Math.round((n-d)*100)/100);
export default slice.reducer;
