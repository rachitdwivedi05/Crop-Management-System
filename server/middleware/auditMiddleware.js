import AuditLog from '../models/AuditLog.js';

export function audit(action, entity) {
  return async (req, res, next) => {
    res.on('finish', () => {
      if (res.statusCode < 400) {
        AuditLog.create({
          actorId: req.user?._id,
          action,
          entity,
          entityId: req.params.id,
          metadata: { method: req.method, path: req.originalUrl },
          ip: req.ip,
        }).catch(() => {});
      }
    });
    next();
  };
}
