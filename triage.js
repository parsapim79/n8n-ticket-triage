// n8n Code node, Run Once for All Items
const seen = new Set();
return $input.all().map(({json: ticket}) => {
  const { id, intent, ageMinutes } = ticket;
  if (typeof id !== 'string' || !id.trim() ||
      !['human_review','clarify','billing','plans','access'].includes(intent) ||
      !Number.isFinite(ageMinutes) || ageMinutes < 0) {
    return {json: { action: 'invalid' }};
  }
  const key = id.trim();
  if (seen.has(key)) return {json: {id: key, action: 'duplicate'}};
  seen.add(key);
  const priority = intent === 'human_review' || ageMinutes >= 30 ? 'high' : 'normal';
  const queue = intent === 'clarify' ? 'intake' : intent;
  return {json: {id: key, queue, priority, action: 'route'}};
});
