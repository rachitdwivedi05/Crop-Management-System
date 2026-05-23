export function validate(schema, source = 'body') {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      res.status(422);
      return next(new Error(error.details.map((detail) => detail.message).join(', ')));
    }

    req[source] = value;
    next();
  };
}
