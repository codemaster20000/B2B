# Accessibility Guidelines

Target WCAG 2.2 AA by default.

- Use native interactive elements: `button` for actions and links for navigation.
- Every form control needs a programmatically associated label. Hints and errors must be connected with `aria-describedby`.
- Use `aria-invalid` for invalid controls and `role="alert"` for error feedback that needs immediate announcement.
- Keyboard focus must be visibly apparent and meet contrast requirements.
- Do not communicate meaning with colour alone; status components include text labels.
- Respect `prefers-reduced-motion` and avoid motion that blocks or obscures interaction.
- Verify new flows by keyboard before merging: Tab, Shift+Tab, Enter, Space, Escape, and arrow keys where relevant.
- Tabs use `role="tablist"`, `role="tab"`, and `role="tabpanel"`; support Left/Right arrows and Home/End to move focus and change the selected panel.
