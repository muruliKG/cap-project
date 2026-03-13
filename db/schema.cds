namespace training.pm;

entity Categories {
    key ID : Integer;
    name   : String;
}

entity Suppliers {
    key ID : Integer;
    name   : String;
    city   : String;
}

entity Products {
    key ID : Integer;
    name   : String;
    price  : Decimal;

    category_ID : Integer;
    supplier_ID : Integer;

    category : Association to Categories
               on category.ID = category_ID;

    supplier : Association to Suppliers
               on supplier.ID = supplier_ID;
}

entity Orders {
    key ID : Integer;
    customer : String;

    items : Composition of many OrderItems
            on items.order = $self;
}

entity OrderItems {
    key ID : Integer;
    product : String;
    quantity : Integer;
    price : Decimal;

    order : Association to Orders;
}