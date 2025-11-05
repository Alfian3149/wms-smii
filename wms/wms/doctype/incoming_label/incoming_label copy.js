// Copyright (c) 2025, alfian and contributors
// For license information, please see license.txt

frappe.ui.form.on("Incoming Label", {
 	refresh(frm) {
        //$(".grid-add-row").hide();
        var $icon = $('<span class="input-icon" style="position:absolute; right:10px; top:50%;cursor:pointer; color:#000000ff;"><i class="fa fa-calendar"></i></span>'); 

        var $order_date = frm.get_field('order_date').$input;
        var $transaction_date = frm.get_field('transaction_date').$input;
        var $due_date = frm.get_field('due_date').$input;
        var $expire_date = frm.get_field('expire_date').$input;
        console.log($order_date);
        console.log($expire_date);
        /* $order_date.parent().css('position', 'relative'); 
        $order_date.after($icon); 
        $transaction_date.parent().css('position', 'relative'); 
        $transaction_date.after($icon); 
        
        conso
        $expire_date.parent().css('position', 'relative');  */
        //$due_date.parent().css('position', 'relative'); 
        $order_date.after($icon); 
        //$transaction_date.parent().css('position', 'relative'); 
        $expire_date.after($icon); 
        console.log($order_date);
        console.log($expire_date);
        // Style the icon (positioning, size, cursor, etc.)
        
       /*  $icon.css({
            'position': 'absolute',
            'right': '10px',
            'top': '75%',
            'transform': 'translateY(-50%)',
            'cursor': 'pointer',
            'color': '#000000ff'
        }); */
 	},
});
