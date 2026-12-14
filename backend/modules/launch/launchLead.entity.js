// Waitlist leads from the white-label sales landing (/launch). Self-contained, additive table;
// no associations to the real domain. A brand-new table → prod's sequelize.sync() creates it on
// restart (only NEW COLUMNS on existing tables need a manual ALTER, not new tables).
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => sequelize.define(
  'LaunchLead',
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    email: { type: DataTypes.STRING, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: true },
    company: { type: DataTypes.STRING, allowNull: true },
    // Which tier they were looking at when they signed up: starter | pro | enterprise | null.
    plan: { type: DataTypes.STRING(32), allowNull: true },
    message: { type: DataTypes.TEXT, allowNull: true },
    locale: { type: DataTypes.STRING(8), allowNull: true },
    // Where on the page the form was submitted (hero | pricing | calculator | cta…).
    source: { type: DataTypes.STRING(32), allowNull: true },
    ip: { type: DataTypes.STRING(45), allowNull: true },
    userAgent: { type: DataTypes.TEXT, allowNull: true },
    referer: { type: DataTypes.TEXT, allowNull: true },
    // Owner-side CRM flag for the admin list.
    contacted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  },
  { tableName: 'launch_leads', underscored: true, timestamps: true },
);
