# TODO

## Approval Service - Additional Features to Consider

- [ ] Add Swagger/OpenAPI documentation (`Swashbuckle.AspNetCore`)
- [ ] Add FluentValidation for request DTOs (e.g. validate required fields, email format, password strength)
- [ ] Add rate limiting middleware to protect API endpoints
- [ ] Implement proper refresh token storage in DB with revocation support
- [ ] Add role-based authorization (Admin vs Teacher) instead of just `[Authorize]`
- [ ] Implement batch approval endpoint (approve/reject multiple at once)
- [ ] Add SignalR notification dispatch from `ApprovalConsumerService` when new approvals arrive
- [ ] Add push notification integration (Firebase/APNs) in `ApprovalConsumerService`
- [ ] Add pagination metadata to response headers (X-Total-Count, Link)
- [ ] Add audit logging middleware (who accessed what, when)
- [ ] Add EF Core query filters for soft-delete (e.g. `IsActive` on Teacher)
- [ ] Add database seeding for development (sample schools, teachers, approvals)
- [ ] Add integration tests with Testcontainers (PostgreSQL + RabbitMQ)
- [ ] Add unit tests for `ApprovalService`, `NotificationService`, `ActionHistoryService`
- [ ] Add `.gitignore` for the C# project (bin/, obj/, etc.)

## Web Frontend - Additional Features to Consider

- [ ] Add dark mode support (Tailwind `dark:` classes + toggle in navbar)
- [ ] Add PWA support (service worker, manifest.json) for installable app
- [ ] Add offline indicator and queued actions when backend is unreachable
- [ ] Add keyboard shortcuts (e.g. `a` to approve, `r` to reject on detail page)
- [ ] Add bulk approve/reject on the approvals list page (checkbox selection)
- [ ] Add search/full-text filter on approvals (by student name, title, description)
- [ ] Add notification preferences page (wire up to `/api/notifications/preferences`)
- [ ] Add user profile/settings page (wire up to `/api/teachers/{id}` PUT)
- [ ] Add data export (CSV/PDF) for action history
- [ ] Add i18n support (German is hardcoded, add English translations)
- [ ] Add E2E tests with Playwright
- [ ] Add skeleton/shimmer loading states instead of plain spinners
- [ ] Add confirmation dialogs before approve/reject actions
- [ ] Add sound/browser notification for new real-time approvals
- [ ] Add drag-to-refresh on mobile (pull-to-refresh pattern)
- [ ] Add approval deadline countdown timer on detail page
