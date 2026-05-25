## C1. How would you prove that our Xero API connection is working before checking invoices?  
Call the GET https://api.xero.com/connections endpoint first. This is the **standard health-check handshake for Xero's OAuth 2.0 integration.**  
A successful response returns **an array of connected organisations** with their `tenantId`, `tenantName`, and `tenantType`. If you get a 200 OK with data, the connection is confirmed working.  

To be more specific, there are 2 steps:  

**1. Get Access Tokens**:
```bash
curl -X POST https://identity.xero.com/connect/token \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -u "YOUR_CLIENT_ID:YOUR_CLIENT_SECRET" \
  -d "grant_type=refresh_token&refresh_token=YOUR_REFRESH_TOKEN"

##will response access token
Your_ACCESS_TOKEN=xxxx
```

**2. Test the connection**:  

```bash
curl -X GET https://api.xero.com/connections \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"

##success response
[
  {
    "id": "b2c12345-xxxx-xxxx-xxxx-abcdef123456",
    "authEventId": "a1b2c3d4-xxxx-xxxx-xxxx-111222333444",
    "tenantId": "9b198d64-xxxx-xxxx-xxxx-aabbccddeeff",
    "tenantIdGuid": "9b198d64-xxxx-xxxx-xxxx-aabbccddeeff",
    "tenantName": "My Company Ltd",
    "tenantType": "ORGANISATION"
  }
]
```
## C2. If /connections works but GET /Invoices fails, what would you check?
Since auth is proven working, the issue is likely one of the following:  
- **Missing or wrong Xero-Tenant-Id header** — The tenant ID from /connections must be passed as a header (Xero-Tenant-Id: <tenantId>) on every Accounting API call. A mismatch or omission causes failure.
- **Insufficient OAuth scopes** — The token may have been issued without the accounting.transactions or accounting.transactions.read scope required to access invoices. You'd need to re-authorise with the correct scopes.
- **Expired access token** — Xero access tokens expire after 30 minutes. To maintain uninterrupted access, you need the offline_access scope to receive a refresh token, and refresh tokens should be renewed proactively before expiry using the /connect/token endpoint. Satva Solutions
- **Wrong base URL or API path** — The Accounting API base is https://api.xero.com/api.xro/2.0/Invoices, not the identity/connections base URL.
- **Organisation plan restriction** — The connected Xero organisation may not have a plan that supports the endpoint being called.
## C3. What endpoint would you call to check invoices?
**GET https://api.xero.com/api.xro/2.0/Invoices**  
According to the api document, this endpoints returns all invoices.  
Besides, useful parameters can be used:  
- Page: Number //limit the number of results. Improve the request performance
- Status: InvoiceStatus //filter the invoices with corresponding status. Preferably 'AUTHORISED'
- ModifiedAfter: String // with HTTP cache, to quickly filter and find out those cached invoices, improving the request performance.
## C4. How would you check one specific invoice?
**Append the InvoiceID (a UUID) or the InvoiceNumber directly to the path:**  
`GET https://api.xero.com/api.xro/2.0/Invoices/{InvoiceID}`  
Example:   
`GET https://api.xero.com/api.xro/2.0/Invoices/243216b7-8cf7-4c1d-a4d0-59a5c40e8c47`
This returns the full detail of a single invoice including line items, contact, status, payments, and history.   

**We can also look up by invoice number** using https://api.xero.com/api.xro/2.0/Invoices?InvoiceNumbers=INV-0001 as a **query parameter on the list endpoint**.
## C5. If the invoice API returns 429, how should the backend handle it
Xero enforces rate limits of **60** API requests per minute and **5,000 API requests** per day per connected organisation. If these limits are exceeded, the API returns a 429 Too Many Requests error.  
The backend should handle it with this strategy:  
1. Read the response headers first:  
The response includes an **X-Rate-Limit-Problem** header indicating whether the minute or day limit was hit, and **X-MinLimit-Remaining / X-DayLimit-Remaining** headers report remaining quota. 
2. Respect the Retry-After header:  
If you exceed a rate limit, you will receive a **Retry-After HTTP** header that tells you how many seconds to wait before making another request. Your backend should pause for at least that many seconds before retrying. 
3. Implement exponential backoff:  
Start with the **Retry-After** value, then double the wait time on subsequent **429s**. This prevents hammering the API immediately after the window resets. 
4. Reduce call volume proactively:  
Batch multiple operations — you can create more than one invoice in a single PUT or POST call; a ceiling of about 50 nodes per request is practical. 
Use **If-Modified-Since** for sync operations to avoid fetching unchanged data.
Cache slowly-changing resources like contacts or tax rates locally.  
5. If the day limit is hit, queue remaining work and resume after midnight UTC when the daily quota resets.