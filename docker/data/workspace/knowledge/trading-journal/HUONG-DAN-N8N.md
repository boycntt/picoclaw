# 📘 HƯỚNG DẪN XÂY DỰNG N8N WORKFLOW

## PHẦN 1: CÀI ĐẶT N8N

### Option 1: Docker (Khuyến nghị)
docker run -d --name n8n -p 5678:5678 n8nio/n8n

### option 2: npm
npm install -g n8n
n8n start

### option 3: n8n Cloud
https://n8n.io/cloud

### Truy cập
http://localhost:5678

## PHẦN 2: GIAO DIỆN

### 5 Khu vực chính

WORKFLOW EDITOR (giữa)
- Kéo thả nodes
- Kết nối nodes bằng arrows
- Double click để config

NODE PANEL (trái)
- Trigger nodes (bắt đầu)
- Action nodes (hành động)
- Logic nodes (điều kiện)
- AI nodes (GPT, Claude)

CANVAS (giữa)
- Nơi build workflow
- Zoom in/out
- Pan left/right

EXECUTION PANEL (dưới)
- Xem kết quả mỗi node
- Debug errors
- Test workflow

SETTINGS (phải)
- Config từng node
- Credentials
- Parameters

### 6 Loại Nodes

1. TRIGGER NODES (Bắt đầu)
- Manual Trigger: Chạy thủ công
- Schedule Trigger: Chạy theo lịch
- Webhook Trigger: Chạy khi có HTTP request
- Email Trigger: Chạy khi có email
- Event Trigger: Chạy khi có event

2. ACTION NODES (Hành động)
- HTTP Request: Gọi API
- Send Email: Gửi email
- Set: Tạo/chỉnh data
- Code: Custom logic
- Database: Query/update DB

3. LOGIC NODES (Điều kiện)
- IF: Điều kiện 2 nhánh
- Switch: Điều kiện nhiều nhánh
- Loop: Lặp qua list
- Merge: Kết hợp data
- Filter: Lọc data

4. TRANSFORM NODES (Chuyển đổi)
- Set: Tạo data mới
- Code: Transform custom
- Date & Time: Format date
- Math: Tính toán
- String: Format text

5. AI NODES
- AI Agent: GPT/Claude agent
- AI Tool: Call AI model
- Memory: Lưu context
- Vector Store: Semantic search

6. OUTPUT NODES
- Respond to Webhook: Trả HTTP response
- Send Email: Gửi email
- Execute Command: Chạy shell
- No Operation: Kết thúc

## PHẦN 3: BUILD WORKFLOW ĐẦU TIÊN

### WORKFLOW 1: Email Welcome Series

Trigger: Webhook (form submit)
    ↓
Set: Extract form data
    ↓
IF: Check email valid?
    ↓ True
Send Email: Welcome email
    ↓
Wait: 3 days
    ↓
Send Email: Tips email
    ↓
Wait: 3 days
    ↓
Send Email: Offer email

### WORKFLOW 2: Social Media Auto-Post

Trigger: Schedule (9am daily)
    ↓
HTTP Request: Get trending topics (API)
    ↓
AI Agent: Generate post content
    ↓
Set: Format for platform
    ↓
HTTP Request: Post to Twitter
    ↓
HTTP Request: Post to LinkedIn
    ↓
HTTP Request: Post to Facebook
    ↓
Send Email: Report sent

### WORKFLOW 3: Lead Scoring

Trigger: New contact in CRM
    ↓
Set: Get contact info
    ↓
HTTP Request: Enrich data (Clearbit)
    ↓
Code: Calculate lead score
    ↓
IF: Score > 70?
    ↓ High
Send Email: Alert sales team
    ↓
HTTP Request: Add to hot leads list

### WORKFLOW 4: Daily Report

Trigger: Schedule (6pm daily)
    ↓
HTTP Request: Get analytics data
    ↓
Code: Calculate metrics
    ↓
AI Agent: Write summary
    ↓
Send Email: Daily report
    ↓
HTTP Request: Post to Slack


## PHẦN 4: N8N CHO AFFILIATE MARKETING

### WORKFLOW 5: Amazon Affiliate Auto

Trigger: Schedule (daily 8am)
    ↓
HTTP Request: Get trending products (Amazon API)
    ↓
AI Agent: Write product review
    ↓
Set: Add affiliate links
    ↓
HTTP Request: Post to WordPress
    ↓
HTTP Request: Share on social media
    ↓
Send Email: Report published

### WORKFLOW 6: Commission Tracker

Trigger: Schedule (hourly)
    ↓
HTTP Request: Get affiliate reports
    ↓
Code: Calculate total commissions
    ↓
IF: Commission > target?
    ↓ Yes
Send Email: Alert! Target reached
    ↓ No
Set: Update dashboard
    ↓
HTTP Request: Update Google Sheets

### WORKFLOW 7: Content Distribution

Trigger: New blog post (RSS)
    ↓
Set: Extract title + URL
    ↓
AI Agent: Create social posts
    ↓
IF: Platform = Twitter?
    ↓ Yes
HTTP Request: Post to Twitter
    ↓
IF: Platform = LinkedIn?
    ↓ Yes
HTTP Request: Post to LinkedIn
    ↓
IF: Platform = Email?
    ↓ Yes
Send Email: Newsletter

## PHẦN 5: AI AGENT TRONG N8N

### Workflow 8: AI Customer Support

Trigger: New support ticket
    ↓
AI Agent: Analyze ticket
    ├── Memory: Ticket history
    └── Tool: Knowledge base search
    ↓
IF: Can auto-resolve?
    ↓ Yes
AI Agent: Draft response
    ↓
IF: Confidence > 90%?
    ↓ Yes
Send Email: Auto-reply
    ↓ No
Send Email: Alert human agent

### Workflow 9: AI Research Agent

Trigger: Manual (research topic)
    ↓
AI Agent: Research
    ├── Tool: Web search
    ├── Tool: Read articles
    └── Tool: Summarize
    ↓
AI Agent: Write report
    ↓
Set: Format report
    ↓
Send Email: Deliver report

### Workflow 10: AI Content Generator

Trigger: Schedule (daily)
    ↓
AI Agent: Generate content ideas
    ↓
IF: Ideas > 3?
    ↓ Yes
AI Agent: Write full articles
    ↓
Set: Format for blog
    ↓
HTTP Request: Post to WordPress
    ↓
Send Email: Content published

## PHẦN 6: BEST PRACTICES

### 10 Rules

1. TEST trước khi live
2. Bắt đầu đơn giản
3. Thêm error handling
4. Log everything
5. Monitor executions
6. Use credentials (không hardcode)
7. Break workflows nhỏ
8. Reuse templates
9. Document workflows
10. Review regularly

### Common Mistakes

1. Không có error handling
2. Quá phức tạp (một workflow = mọi thứ)
3. Hardcode credentials
4. Không test
5. Không monitor

### Tips

1. Dùng community templates
2. Bắt đầu với simple workflow
3. Thêm nodes dần dần
4. Test mỗi node riêng
5. Save credentials an toàn
6. Monitor execution logs

