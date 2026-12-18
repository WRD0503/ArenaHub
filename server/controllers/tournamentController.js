import Tournament from '../models/Tournament.js';

const fields = ['name', 'game', 'description', 'format', 'maxTeams', 'startDate', 'prizePool', 'status'];
const pickFields = (body) => Object.fromEntries(fields.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]));

export async function getTournaments(req, res) {
  try {
    const { search, status, game } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (game) filter.game = new RegExp(game, 'i');
    if (search) filter.$or = [{ name: new RegExp(search, 'i') }, { game: new RegExp(search, 'i') }];
    const tournaments = await Tournament.find(filter).populate('createdBy', 'name').sort({ startDate: 1 });
    res.json({ count: tournaments.length, tournaments });
  } catch (error) { res.status(500).json({ message: 'Could not retrieve tournaments.', error: error.message }); }
}

export async function getTournament(req, res) {
  try {
    const tournament = await Tournament.findById(req.params.id).populate('createdBy', 'name');
    if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
    res.json({ tournament });
  } catch (error) { res.status(400).json({ message: 'Invalid tournament ID.', error: error.message }); }
}

export async function createTournament(req, res) {
  try {
    const data = pickFields(req.body);
    const tournament = await Tournament.create({ ...data, createdBy: req.user._id });
    res.status(201).json({ message: 'Tournament created.', tournament });
  } catch (error) { res.status(400).json({ message: 'Could not create tournament. Check required fields.', error: error.message }); }
}

export async function updateTournament(req, res) {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
    if (tournament.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'You can only edit tournaments you created.' });
    Object.assign(tournament, pickFields(req.body));
    await tournament.save();
    res.json({ message: 'Tournament updated.', tournament });
  } catch (error) { res.status(400).json({ message: 'Could not update tournament.', error: error.message }); }
}

export async function deleteTournament(req, res) {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) return res.status(404).json({ message: 'Tournament not found.' });
    if (tournament.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'You can only delete tournaments you created.' });
    await tournament.deleteOne();
    res.json({ message: 'Tournament deleted.' });
  } catch (error) { res.status(400).json({ message: 'Could not delete tournament.', error: error.message }); }
}
