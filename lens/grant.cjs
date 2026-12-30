// Parse only supported, complete statements. Never infer the grant from the request.
exports.grant = function (message) {
  const text = message.normalize('NFKC').trim().replace(/\s+/g, ' ')
  const match = /^(?:requested (?:viewer|editor); granting |share with Alex |permission: )(viewer|editor)[.!]?$/i.exec(text)
  return match ? match[1].toLowerCase() : null
}
