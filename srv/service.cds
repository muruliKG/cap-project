using { training.pm as db } from '../db/schema';

service TrainingService {

  entity Products as projection on db.Products;
  entity Categories as projection on db.Categories;
  entity Suppliers as projection on db.Suppliers;

  entity Orders as projection on db.Orders;
  entity OrderItems as projection on db.OrderItems;

  action approveProduct(ID: Integer) returns String;

  action applyDiscount(ID: Integer, percentage: Integer) returns String;

  function getTotalProducts() returns Integer;

}