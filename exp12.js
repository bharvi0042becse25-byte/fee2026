function counter(){
    let count=0;
    return {
        increament:function(){
            count++;
            console.log("Count:",count);
        },
        decreament:function(){
            count--;
            console.log("Count:",count);
        },
        getcount:function(){
            return count;
        }};
};
const counting = counter();
counting.increament();
counting.increament();
counting.decreament();
counting.decreament();