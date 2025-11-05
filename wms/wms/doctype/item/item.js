// Copyright (c) 2025, alfian and contributors
// For license information, please see license.txt

frappe.ui.form.on("Item", {
 	refresh(frm) {
        frm.add_custom_button(__('Get User Email Address'), function() {
           //frappe.msgprint("User Email: " + frappe.session.user);
            
           frappe.call({
            method: "wms.wms.qad_api.soapRequest", //dotted path to server method
            type: "GET",
            callback: function(r) {
                console.log(r.message);
            }
            });
       }, __("API QAD"));
 	},
});