# Test Cases

**ID:** TC-ECOM-001 | **Version:** 2.0

| ID | Scenario | Expected result | Priority |
|---|---|---|---|
| TC-01 | Search for Nimbus 14 | One matching product is displayed | High |
| TC-02 | Select 1 TB storage | Product price updates to $1,049.00 | High |
| TC-03 | Add selected product to cart | Cart count and total update | High |
| TC-04 | Submit declined payment card | Payment is rejected and no order is created | High |
| TC-05 | Complete valid guest checkout | Order confirmation is displayed | High |
| TC-06 | Attempt to buy a sold-out product | Purchase is unavailable | Medium |

## Test data

| Purpose | Value |
|---|---|
| Product search | Nimbus 14 |
| Storage option | 1 TB |
| Successful test card | 4111 1111 1111 1111 |
| Declined test card | 4000 0000 0000 0002 |
| Expiry | 12/30 |
| CVC | Any 3-digit test value |

All payment values are for the demonstration environment only.