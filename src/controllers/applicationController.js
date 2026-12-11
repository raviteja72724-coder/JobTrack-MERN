import Application from '../models/Application.js';

const allowed = ['Applied', 'Interview', 'Selected', 'Rejected'];
const fields = ['company', 'role', 'status', 'location', 'jobType', 'salary', 'appliedDate', 'jobUrl', 'notes'];

export async function listApplications(req, res) {
  const { status, search } = req.query;
  const query = { user: req.user._id };
  if (status && allowed.includes(status)) query.status = status;
  if (search?.trim()) query.$or = [
    { company: { $regex: search.trim(), $options: 'i' } },
    { role: { $regex: search.trim(), $options: 'i' } }
  ];
  const applications = await Application.find(query).sort({ appliedDate: -1, createdAt: -1 });
  res.json({ applications });
}
export async function createApplication(req, res) {
  const { company, role, status, appliedDate } = req.body;
  if (!company?.trim() || !role?.trim()) return res.status(400).json({ message: 'Company and role are required' });
  if (status && !allowed.includes(status)) return res.status(400).json({ message: 'Invalid application status' });
  if (appliedDate && Number.isNaN(Date.parse(appliedDate))) return res.status(400).json({ message: 'Invalid applied date' });
  const data = Object.fromEntries(fields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
  const application = await Application.create({ ...data, user: req.user._id });
  res.status(201).json({ application });
}
export async function getApplication(req, res) {
  const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json({ application });
}
export async function updateApplication(req, res) {
  if (req.body.status && !allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid application status' });
  const data = Object.fromEntries(fields.filter(k => req.body[k] !== undefined).map(k => [k, req.body[k]]));
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id }, data, { new: true, runValidators: true }
  );
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json({ application });
}
export async function deleteApplication(req, res) {
  const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!application) return res.status(404).json({ message: 'Application not found' });
  res.json({ message: 'Application deleted' });
}
