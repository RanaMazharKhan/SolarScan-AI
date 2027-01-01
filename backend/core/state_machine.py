# S3-4: Inspection status state machine (PB-015/060)
# Allowed flow: RECEIVED -> PROCESSING -> COMPLETED / FAILED

TRANSITIONS = {
    'RECEIVED': ['PROCESSING', 'FAILED'],
    'PROCESSING': ['COMPLETED', 'FAILED'],
    'COMPLETED': ['PROCESSING'],  # re-run allowed
    'FAILED': ['PROCESSING'],  # a failed run may be retried
}


def can_transition(current, target):
    return target in TRANSITIONS.get(current, [])


def transition(inspection, target):
    if inspection.status == target:
        return inspection
    if not can_transition(inspection.status, target):
        raise ValueError(f'Inspection {inspection.reference} cannot move from '
                         f'{inspection.status} to {target}.')
    inspection.status = target
    inspection.save(update_fields=['status', 'updated_at'])
    return inspection


def mark_processing(inspection):
    return transition(inspection, 'PROCESSING')


def mark_completed(inspection):
    return transition(inspection, 'COMPLETED')


def mark_failed(inspection):
    return transition(inspection, 'FAILED')