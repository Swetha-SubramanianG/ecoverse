import Activity from '../models/Activity.js';
import School from '../models/School.js';
import User from '../models/User.js';

export async function summary(req, res, next) {
  try {
    const [students, schools, approved] = await Promise.all([
      User.countDocuments({ role: 'Student' }),
      School.countDocuments(),
      Activity.find({ status: 'Approved' })
    ]);
    const impact = approved.reduce((acc, activity) => {
      acc.carbonSavedKg += activity.impact?.carbonSavedKg || 0;
      acc.plasticReducedKg += activity.impact?.plasticReducedKg || 0;
      acc.waterSavedL += activity.impact?.waterSavedL || 0;
      acc.energySavedKwh += activity.impact?.energySavedKwh || 0;
      acc.treesPlanted += activity.impact?.treesPlanted || 0;
      return acc;
    }, { carbonSavedKg: 0, plasticReducedKg: 0, waterSavedL: 0, energySavedKwh: 0, treesPlanted: 0 });
    res.json({ students, schools, approvedActivities: approved.length, impact });
  } catch (error) {
    next(error);
  }
}

export async function leaderboard(req, res, next) {
  try {
    const data = await User.find({ role: 'Student' }).sort({ xp: -1 }).limit(25).select('name xp level carbonSavedKg');
    res.json({ data });
  } catch (error) {
    next(error);
  }
}
